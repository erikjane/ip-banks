"""
Invest Privet · Фундаментал — сборка JSON для сайта из Google-таблиц.

Запускается GitHub Action по расписанию (и по кнопке из Google-таблицы).
Каждая Google-таблица читается ОДНИМ запросом (выгрузка .xlsx по ссылке или values.batchGet), поэтому
лимиты Google не важны: ~3–5 запросов за прогон, посетители сайта к Google
не обращаются вообще — они читают готовые JSON из GitHub Pages.

Локально (без Google) можно собрать из .xlsx-выгрузок:
    python build_data.py --xlsx data/ --out site/data
"""
import argparse, datetime as dt, json, os, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
CONFIG = json.loads((HERE / "config.json").read_text(encoding="utf-8"))


# ---------- общие утилиты ----------
ERR_RE = re.compile(r"^#(VALUE!|DIV/0!|N/A|REF!|NAME\?|NUM!|NULL!|ERROR!|SPILL!|CALC!|GETTING_DATA)", re.I)
def clean_cell(v):
    if v is None:
        return ""
    if isinstance(v, float):
        if v != v or v in (float("inf"), float("-inf")):
            return ""
        return round(v, 6)
    if isinstance(v, (dt.date, dt.datetime)):
        return v.strftime("%d.%m.%Y")
    if isinstance(v, str):
        s = v.strip()
        if ERR_RE.match(s):  # ошибки формул: #VALUE!, #DIV/0!, #N/A, #REF! ... (в т.ч. с пояснением Google в скобках)
            return ""
        return s
    return v


def trim_grid(rows):
    out = []
    for r in rows:
        r = [clean_cell(v) for v in r]
        while r and r[-1] == "":
            r.pop()
        out.append(r)
    while out and not out[-1]:
        out.pop()
    return out


def excel_serial_to_iso(v):
    if isinstance(v, (int, float)) and 20000 < v < 80000:
        return (dt.date(1899, 12, 30) + dt.timedelta(days=int(v))).isoformat()
    if isinstance(v, (dt.date, dt.datetime)):
        return v.strftime("%Y-%m-%d")
    return v


# ---------- источники ----------
class SheetsSource:
    """Google Sheets API: один batchGet на таблицу."""

    def __init__(self):
        from google.oauth2 import service_account
        from googleapiclient.discovery import build
        info = json.loads(os.environ["GOOGLE_SERVICE_ACCOUNT_JSON"])
        creds = service_account.Credentials.from_service_account_info(
            info, scopes=["https://www.googleapis.com/auth/spreadsheets.readonly"])
        self.api = build("sheets", "v4", credentials=creds, cache_discovery=False).spreadsheets()

    def sheet_names(self, sid):
        meta = self.api.get(spreadsheetId=sid, fields="sheets.properties.title").execute()
        return [s["properties"]["title"] for s in meta["sheets"]]

    def grids(self, sid, names):
        res = self.api.values().batchGet(
            spreadsheetId=sid, ranges=[f"'{n}'" for n in names],
            valueRenderOption="UNFORMATTED_VALUE", dateTimeRenderOption="FORMATTED_STRING").execute()
        return {n: trim_grid(vr.get("values", [])) for n, vr in zip(names, res["valueRanges"])}


class ExportSource:
    """Без ключей Google: скачивает таблицу целиком как .xlsx (один запрос на таблицу).
    Нужен доступ «Все, у кого есть ссылка — Читатель»."""

    def __init__(self):
        self._cache = {}

    def _wb(self, sid):
        if sid not in self._cache:
            import io, urllib.request, openpyxl
            url = f"https://docs.google.com/spreadsheets/d/{sid}/export?format=xlsx"
            req = urllib.request.Request(url, headers={"User-Agent": "ip-site-bot"})
            with urllib.request.urlopen(req, timeout=120) as r:
                data = r.read()
            if not data.startswith(b"PK"):
                raise RuntimeError(f"Таблица {sid} не открыта по ссылке (Google вернул страницу входа)")
            self._cache[sid] = openpyxl.load_workbook(io.BytesIO(data), data_only=True)
        return self._cache[sid]

    def sheet_names(self, sid):
        return self._wb(sid).sheetnames

    def grids(self, sid, names):
        wb = self._wb(sid)
        return {n: trim_grid([[c.value for c in row] for row in wb[n].iter_rows()]) for n in names if n in wb.sheetnames}


class XlsxSource:
    """Локальные .xlsx-выгрузки (для проверки без доступа к Google)."""

    def __init__(self, folder):
        self.folder = Path(folder)

    def _wb(self, sid):
        import openpyxl
        f = self.folder / f"{sid}.xlsx"
        return openpyxl.load_workbook(f, data_only=True)

    def sheet_names(self, sid):
        return self._wb(sid).sheetnames

    def grids(self, sid, names):
        wb = self._wb(sid)
        return {n: trim_grid([[c.value for c in row] for row in wb[n].iter_rows()]) for n in names if n in wb.sheetnames}


# ---------- сборка ----------
def pick_sheets(all_names, rule):
    inc, exc = rule.get("include"), re.compile(rule.get("exclude", r"^$"), re.I)
    names = [n for n in all_names if not exc.search(n)]
    if inc:
        names = [n for n in inc if n in all_names]
    return names


def retail_data(grids):
    sheets, targets, notes = {}, {}, {}
    for name, rows in grids.items():
        vi = name == "ВИ"
        mult = next(i for i,r in enumerate(rows) if r and str(r[0]).startswith("Мультипликаторы"))
        head = rows[0][:]
        ltm = max(i for i,v in enumerate(head) if str(v).startswith("LTM"))
        head[ltm] = "LTM"
        for i in range(ltm+1,len(head)):
            if isinstance(head[i],(float,int)):
                head[i] = f"П{int(head[i])}"
        grid = [head]
        aliases = {1:"Инфляция",13:"Темпы роста",15:"Темпы роста",17:"Темпы роста",19:"Темпы роста",
                   20:"Рентабельность EBITDA",21:"Рентабельность чистой прибыли",28:"Дивиденды на акцию, ₽",
                   31:"Дивиденды / прибыль, %",35:"Капитал",43:"P/E",46:"EV/EBITDA",47:"Долг/EBITDA"}
        for i,r in enumerate(rows[1:mult],1):
            if not r or str(r[0]).startswith(("Отчет","Дивиденды по дате","Баланс","Стоимость","Рыночная стоимость","Финансовые результаты","Денежный поток,")) or r[0]=="Дивиденды":
                grid.append([])
            else:
                grid.append([aliases.get(i,r[0]) if vi else r[0],"",*r[2:len(head)]])
        if vi:
            if not all(rows[i][0].startswith("Расчётная цена") for i in (70,75)):
                raise ValueError("Check VSEH valuation rows")
            prices = rows[70][2:5] + rows[75][2:5]
            grid.extend([[],*([r[0],"",*r[2:len(head)]] for r in rows[50:60]),[],
                         *([r[0],"",*r[2:len(head)]] for r in rows[61:67])])
        grid.append(["Мультипликаторы"])
        for i in range(mult+1,mult+7):
            r=rows[i]
            if not r: break
            grid.append([aliases.get(i,r[0]),"",*r[2:len(head)]] if vi else r[:len(head)])
        grid.append(["Мультипликаторный прогноз"])
        if vi:
            for method,indices in [("P/E",[68,69,70,71]),("EV/EBITDA",[72,73,74,75,76])]:
                grid.append([method,*rows[67][2:5]])
                for i in indices:
                    label={70:"Целевая цена",75:"Целевая цена",71:"Апсайд",76:"Апсайд"}.get(i,rows[i][0])
                    grid.append([label,*rows[i][2:5]])
                grid.append([])
            notes[name]=" ".join(rows[i][2] for i in (77,78))
        else:
            start=next(i for i,r in enumerate(rows) if r and r[0]=="Мультипликаторный прогноз")
            end=next(i for i,r in enumerate(rows) if "ИТОГОВАЯ СС" in r)
            col=rows[end].index("ИТОГОВАЯ СС")
            values=rows[end+2]
            prices = []
            for j in range(col,len(rows[end+1])):
                if not rows[end+1][j]: break
                prices.append(values[j] if j<len(values) else "")
            width=3
            for r in rows[start+1:end+4]:
                if not r or not r[0]:
                    grid.append([])
                    continue
                if str(r[0]).startswith("Собственное значение") and not any(r[1:3]): continue
                line=r[:width]
                if name=="лента" and r[0]=="EV/EBITDA":
                    width=5
                    line=[*r[:3],"П2028 · 1","П2028 · 2"]
                grid.append(line)
        if len(prices)<2 or (vi and len(prices)!=6) or not all(isinstance(v,(int,float)) for v in prices):
            raise ValueError(f"Missing retail targets: {name}")
        targets[name]=round(sum(prices)/len(prices),6)
        sheets[name]=trim_grid(grid)
    return {"id":"retail","sheets":sheets,"targets":targets,"notes":notes}


def build_sector(src, sector):
    sid = sector["spreadsheet_id"]
    names = pick_sheets(src.sheet_names(sid), sector.get("sheets", {}))
    grids = src.grids(sid, names)
    if sector["id"] == "retail":
        if set(grids) != set(sector["sheets"]["include"]):
            raise ValueError("Missing retail sheets")
        return retail_data(grids)
    if sector["id"] == "construction":
        if set(grids) != set(sector["sheets"]["include"]):
            raise ValueError("Missing construction company sheets")
        source = sector["bond_source"]
        bonds = src.grids(source["spreadsheet_id"], [source["sheet"]])[source["sheet"]]
        header = next(i for i, row in enumerate(bonds) if row and str(row[0]).lower() == "компания")
        issuers = [row[:15] for row in bonds[header + 1:] if len(row) >= 14 and row[0] and row[2]]
        if not issuers:
            raise ValueError("No construction bond issuers")
        return {"id": "construction", "sheets": construction_grids(grids), "bonds": issuers}
    if sector["id"] in ("fertilizers", "industry", "metals"):
        if any(not grids.get(name) for name in sector["sheets"]["include"]):
            raise ValueError(f"Missing company sheets for {sector['id']}")
        grids = {name: industrial_grid(rows, include_target_note=sector["id"] == "metals")
                 for name, rows in grids.items()}
    if sector["id"] == "pharma":
        if any(not grids.get(name) for name in sector["sheets"]["include"]):
            raise ValueError("Missing pharma sheets")
        grids = pharma_grids(grids)
    if sector["id"] == "consumer":
        if set(grids) != set(sector["sheets"]["include"]):
            raise ValueError("Missing consumer sector sheets")
        summary_notes = {}
        if isinstance(src, SheetsSource):
            result = src.api.get(spreadsheetId=sid, ranges=["'средние'!J5:J8"],
                                 fields="sheets(data(rowData(values(note))))").execute()
            note_rows = result["sheets"][0]["data"][0].get("rowData", [])
            for row, note_row in zip(grids["средние"][3:7], note_rows):
                values = note_row.get("values", [])
                if values and values[0].get("note"):
                    summary_notes[row[0].rstrip("*")] = values[0]["note"]
        return {"id": sector["id"], "sheets": consumer_grids(grids, summary_notes)}
    if sector["id"] == "oilgas":
        if set(grids) != set(sector["sheets"]["include"]):
            raise ValueError("Missing oil and gas sheets")
        pref = surgut_pref(grids.pop("Сургутпреф"))
        return {"id": "oilgas", "sheets": oilgas_grids(grids), "surgutPref": pref}
    if sector["id"] == "nonferrous":
        if set(grids) != set(sector["sheets"]["include"]):
            raise ValueError("Missing nonferrous metals sheets")
        return {"id": sector["id"], "sheets": nonferrous_grids(grids)}
    if sector["id"] in ("grids", "power"):
        if set(grids) != set(sector["sheets"]["include"]):
            raise ValueError("Missing electricity grid sheets")
        return {"id": sector["id"], "sheets": electricity_grids(grids)}
    return {"id": sector["id"], "sheets": grids}


def industrial_grid(rows, include_target_note=False):
    """Publish financial values, period labels and valuation scenarios."""
    header = rows[0]
    last_col = next(c for c, value in enumerate(header) if str(value).lower().startswith("прогноз"))
    forecast_row = next(i for i, row in enumerate(rows) if row and row[0] == "Мультипликаторный прогноз")
    total_row = next(i for i, row in enumerate(rows) if "ИТОГОВАЯ СС" in row)
    total_col = rows[total_row].index("ИТОГОВАЯ СС")
    clean = [header[:last_col + 1]]
    for i, row in enumerate(rows[1:total_row + 4], 1):
        if i < forecast_row:
            label = row[0] if row else ""
            clean.append([label, *(v if isinstance(v, (int, float)) else "" for v in row[1:last_col + 1])] if label else [])
            continue
        scenario = row[:3]
        if total_row <= i <= total_row + 3:
            start = total_col - 1 if i == total_row + 3 else total_col
            end = total_col + 2
            scenario += [""] * (start - len(scenario)) + row[start:end]
        clean.append(scenario)
    if include_target_note:
        following = rows[total_row + 4:total_row + 5]
        note = following[0][0] if following and following[0] else None
        if isinstance(note, str) and re.search(r"справедлив|целев", note, re.I):
            clean.extend([[], ["Комментарий к целевой цене", note]])
    return trim_grid(clean)


def pharma_grids(grids):
    """Keep the sector comparison and the three issuers' numeric data."""
    summary = grids["средние"]
    comparison = next(i for i, row in enumerate(summary) if "Прогноз дивидендной доходности 2026" in row)
    result = {"средние": trim_grid([row[:11] for row in summary[comparison:comparison + 4]])}
    for name, rows in grids.items():
        if name == "средние":
            continue
        head = rows[0]
        width = max(i for i, value in enumerate(head) if str(value).startswith("Прогноз")) + 1
        header = [str(v).rstrip("*") if isinstance(v, str) else v for v in head[:width]]
        header[1] = "CAGR"
        forecast_headers = header[header.index("LTM") + 1:]
        mult = next(i for i, row in enumerate(rows) if row and row[0] == "Мультипликаторы")
        mult_end = next(i for i in range(mult + 1, len(rows)) if not rows[i] or not rows[i][0])
        body = rows[1:mult]
        if name == "Озон Фармацевтика":
            operations = next(i for i, row in enumerate(rows) if row and row[0] == "Операционные результаты")
            body += [[]] + rows[operations:operations + 18]
        metrics = []
        for row in body + rows[mult:mult_end]:
            label = row[0] if row else ""
            if not isinstance(label, str) or not label or label.startswith("в планах"):
                metrics.append([])
                continue
            values = [v if isinstance(v, (int, float)) else "" for v in row[1:width]]
            if label.lower() == "инфляция":
                values = [v if isinstance(v, str) and re.fullmatch(r"\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?%", v) else value
                          for v, value in zip(row[1:width], values)]
            if name == "Биннофарм" and label in ("Р/Е", "P/S", "P/BV", "EV/EBITDA"):
                continue
            metrics.append([label, *values])
        grid = [header, *metrics, [], ["Мультипликаторный прогноз"]]
        if name != "Биннофарм":
            for method in ("Р/Е", "EV/EBITDA"):
                start = next(i for i in range(mult_end, len(rows))
                             if rows[i][:3] == [method, "LTM", "П2026"])
                scenarios = [method, "LTM", *forecast_headers]
                grid.append(scenarios)
                for row in rows[start + 1:]:
                    if not row or not row[0]:
                        break
                    grid.append(row[:len(scenarios)])
                grid.append([])
        result[name] = trim_grid(grid)
    return result


def consumer_overview_notes(summary):
    if any(row and str(row[0]).startswith("*Абрау Дюрсо") for row in summary):
        return [["«Абрау-Дюрсо» публикует отчётность раз в год. Отчётность за 2026 год пока отсутствует. Ликвидность акций низкая."]]
    return []


def oilgas_overview(summary):
    labels = {
        "LTM нефтяного сегмента": ("oil", "Среднее LTM"),
        "Ср. исторический нефтяного сегмента": ("oil", "Историческое среднее"),
        "LTM газовый сегмент": ("gas", "Среднее LTM"),
        "Ср. исторический газового сегмента": ("gas", "Историческое среднее"),
    }
    return {
        "Сегментные мультипликаторы": [[*labels[row[1]], row[5], row[6]]
                                      for row in summary if len(row) > 6 and row[1] in labels],
        "Примечания к сводной": [["По Башнефти использованы данные за 2025 год. Отчётность за 2026 год пока отсутствует."]]
        if any(len(row) > 1 and str(row[1]).startswith("*Башнефть данные 2025") for row in summary) else [],
    }


def construction_overview_notes(summary):
    return [[row[0].removeprefix("* ").strip()] for row in summary if row and
            str(row[0]).startswith(("* Для расчета", "Данные методы позволяют"))] + [
        ["Риски по оценке аналитика. У Эталона есть вопросы к сделкам с материнской компанией. "
         "У Самолёта и АПРИ высокая долговая нагрузка. У Глоракса ограниченный запас прочности, "
         "а аудитор обращает внимание на непрерывность деятельности."]
        for row in summary if row and str(row[0]).startswith("!!! На сегодня ситуация")
    ]


APRI_VALUATION_NOTE = (
    "Форвардная целевая цена АПРИ рассчитана только по нормализованной прибыли (Mid-Cycle P/E). "
    "Компания не заказывает и не публикует регулярную независимую оценку портфеля, "
    "поэтому метод NAV для АПРИ не применялся."
)


def consumer_grids(grids, summary_notes):
    summary = grids["средние"]
    result = {"средние": [summary[2][:12], *(row[:12] for row in summary[3:7])]}
    result["Примечания к сводной"] = consumer_overview_notes(summary)
    comment_cells = {"Русагро": ((81, 10), (86, 6)), "Инарктика": ((68, 13),)}
    for name, rows in grids.items():
        if name == "средние":
            continue
        header = rows[0][:]
        header = ["LTM" if str(v).startswith("LTM") else str(v).rstrip("*") if isinstance(v, str) else v
                  for v in header]
        if name == "Инарктика":
            header = ["П2028-2029" if value == "2028-2029" else value for value in header]
        ltm = header.index("LTM")
        forecast = next(i for i, row in enumerate(rows) if row and row[0] == "Мультипликаторный прогноз")
        mult = next(i for i, row in enumerate(rows) if row and row[0] == "Мультипликаторы")
        mult_end = next(i for i in range(mult + 1, forecast) if not rows[i] or not rows[i][0])
        body = rows[1:mult] + rows[mult:mult_end]
        grid = [header]
        for row in body:
            grid.append([row[0], *(v if isinstance(v, (int, float)) or
                         (row[0] == "инфляция" and isinstance(v, str) and re.fullmatch(r"[0-9.,– -]+%", v))
                         else "" for v in row[1:len(header)])] if row and row[0] else [])
        grid.append(["Мультипликаторный прогноз"])
        for method in ("EV/EBITDA", "Р/Е"):
            start = next(i for i in range(forecast + 1, len(rows)) if rows[i] and rows[i][0] == method)
            end = next((i for i in range(start + 1, len(rows)) if not rows[i] or not rows[i][0]), len(rows))
            scenarios = [method, "LTM", *header[ltm + 1:]]
            grid.extend([scenarios, *(row[:len(scenarios)] for row in rows[start + 1:end]), []])
        comments = [summary_notes.get(name)]
        for row, col in comment_cells.get(name, ()):
            if len(rows) >= row and len(rows[row - 1]) >= col:
                value = rows[row - 1][col - 1]
                if isinstance(value, str):
                    comments.append(value)
        note = " ".join(v.strip() for v in comments if v)
        if note:
            grid.append(["Комментарий к целевой цене", note])
        result[name] = trim_grid(grid)
    return result


def surgut_pref(rows):
    # Only publish the operating history and the five dividend scenarios.
    if rows[0][0] != "SNGSP" or rows[38][5] != "дивиденд" or rows[42][5] != "апсайд":
        raise ValueError("Check SNGSP scenario layout")
    def numbers(row):
        values = rows[row-1][6:11]
        if len(values) != 5 or not all(isinstance(v, (int, float)) for v in values):
            raise ValueError(f"Missing SNGSP values in row {row}")
        return values
    return dict(years=rows[0][2:10], history=[rows[i][2:10] for i in (1,2,3,7)],
                rates=numbers(32), operating=numbers(34), interest=numbers(35),
                fx=numbers(36), profit=numbers(37), dividend=numbers(39),
                price=numbers(40)[0], yields=numbers(41), targets=numbers(42),
                upside=numbers(43), required=rows[44][7], revenue=rows[10][9])


def oilgas_grids(grids):
    summary = grids["Средние"]
    result = {"средние": [
        ["Компания", "Целевая цена", "Прогноз дивидендной доходности", "Цена", "Капитализация", "Выручка", "Долг/EBITDA", "EV/EBITDA", "P/E"],
        *[[row[1].rstrip("*"), row[8], row[10], row[7], *row[2:7]]
          for row in summary[3:] if len(row) > 10 and row[0] in ("LKOH", "ROSN", "TATN", "SIBN", "BANE", "NVTK", "GAZP")],
    ]}
    result.update(oilgas_overview(summary))
    comment_cells = {"Газпром": [(54, 6), (56, 6), (57, 6)]}
    for name, rows in grids.items():
        if name == "Средние":
            continue
        header = [str(v).rstrip("*").strip() if isinstance(v, str) else v for v in rows[0]]
        first_forecast = next(i for i, v in enumerate(header) if re.match(r"^(П\s*2026|Прогноз)", str(v)))
        assumptions = rows[2][first_forecast:first_forecast + 3]
        scenarios = [f"П2026 · USD/RUB {v:g}" for v in assumptions] if len(assumptions) == 3 and all(isinstance(v, (int, float)) for v in assumptions) else ["П2026"]
        header = header[:first_forecast] + scenarios
        # Some templates leave an empty separator between reporting periods.
        indexes = [i for i, v in enumerate(header) if i < 2 or v]
        forecast = next(i for i, row in enumerate(rows) if row and str(row[0]).lower() == "мультипликаторный прогноз")
        grid = [[header[i] for i in indexes]]
        for row in rows[1:forecast]:
            if not row or not isinstance(row[0], str) or not row[0]:
                grid.append([])
                continue
            values = [row[i] if i < len(row) else "" for i in indexes[1:]]
            grid.append([row[0], *(v if isinstance(v, (int, float)) or
                         (row[0].lower() == "инфляция" and isinstance(v, str) and re.fullmatch(r"[0-9.,– -]+%", v))
                         else "" for v in values)])
        grid.append(["Мультипликаторный прогноз"])
        for method in ("Р/Е", "EV/EBITDA"):
            start = next(i for i in range(forecast + 1, len(rows)) if rows[i] and rows[i][0] == method)
            grid.append([method, "LTM", *scenarios])
            for row in rows[start + 1:]:
                if not row or not isinstance(row[0], str) or not row[0] or row[0] in ("EV/EBITDA", "Р/Е"):
                    break
                grid.append([row[0], *(v if isinstance(v, (int, float)) else "" for v in row[1:2 + len(scenarios)])])
            grid.append([])
        comments = [rows[r - 1][c - 1].strip() for r, c in comment_cells.get(name, ())
                    if len(rows) >= r and len(rows[r - 1]) >= c and isinstance(rows[r - 1][c - 1], str)]
        if comments:
            grid.append(["Комментарий к целевой цене", "\n\n".join(comments)])
        result[name] = trim_grid(grid)
    return result


def nonferrous_grids(grids):
    result = {"средние": [
        ["Компания", "Целевая цена", "Прогноз дивидендной доходности", "Цена", "Капитализация", "Выручка", "Долг/EBITDA", "EV/EBITDA", "P/E"],
        *[[row[1], row[10], row[12], *row[2:7], row[8]]
          for row in grids["Средние"] if len(row) > 12 and row[0] in ("GMKN", "ALRS", "RUAL", "VSMO")],
    ]}
    notes = {"Норникель": (91, 2), "Ависма": (64, 6)}
    for name, rows in grids.items():
        if name == "Средние":
            continue
        header = rows[0]
        columns = [i for i, value in enumerate(header) if i < 2 or value]
        if name in {"Норникель", "Алроса", "Русал в долларах"}:
            first = next(i for i, value in enumerate(header)
                         if str(value).startswith(("П2026", "Прогноз 2026")))
            rate_row = next(row for row in rows if row and str(row[0]).lower().startswith("курс доллара"))
            forecast_columns = range(first, first + (2 if name == "Русал в долларах" else 3))
            if any(i >= len(rate_row) or not isinstance(rate_row[i], (int, float)) for i in forecast_columns):
                raise ValueError(f"{name}: отсутствует курс в прогнозном сценарии")
            columns = [i for i in columns if i < first] + list(forecast_columns)
            labels = []
            for i in forecast_columns:
                rate = f"{rate_row[i]:.2f}" if name == "Норникель" and i == forecast_columns[-1] else f"{rate_row[i]:g}"
                labels.append(f"П2026 · USD/RUB {rate}".replace(".", ","))
            header = [*header[:first], *labels]
        mult = next(i for i, row in enumerate(rows) if row and row[0] == "Мультипликаторы")
        forecast = next(i for i, row in enumerate(rows) if row and row[0] == "Мультипликаторный прогноз")
        mult_end = next(i for i in range(mult + 1, forecast) if not rows[i] or not rows[i][0])
        if name == "Норникель":
            mult_end = next((i for i in range(mult + 1, mult_end)
                             if rows[i] == ["EV/EBITDA"] or
                             (rows[i][0] == "EV/EBITDA" and rows[i][1:2] == ["EV/EBITDA"])), mult_end)
        grid = [[header[i] for i in columns]]
        for row in rows[1:mult] + rows[mult:mult_end]:
            if not row or not isinstance(row[0], str) or not row[0]:
                grid.append([])
                continue
            grid.append([row[0], *(row[i] if i < len(row) and isinstance(row[i], (int, float)) else "" for i in columns[1:])])
        grid.extend([[], ["Мультипликаторный прогноз"]])
        for i in range(forecast + 1, len(rows)):
            row = rows[i]
            if len(row) < 3 or str(row[0]).lower() not in ("ev/ebitda", "р/е", "p/e") or row[1] != "LTM":
                continue
            assumptions = rows[forecast][2:5]
            prefix = "Алюминий, $/т" if name == "Русал в долларах" else "USD/RUB"
            scenarios = [f"П2026 · {prefix} {v:g}" if isinstance(v, (int, float)) else f"П2026 · {v}"
                         for v in assumptions if v != ""]
            scenarios = scenarios or ["П2026"]
            width = 2 + len(scenarios)
            grid.append([row[0], "LTM", *scenarios])
            for values in rows[i + 1:]:
                if not values or not values[0]:
                    break
                grid.append([values[0], *(v if isinstance(v, (int, float)) else "" for v in values[1:width])])
            grid.append([])
        note = ""
        if name in notes:
            r, c = notes[name]
            note = rows[r - 1][c - 1]
        if isinstance(note, str) and note.strip():
            grid.append(["Комментарий к целевой цене", note])
        result[name] = trim_grid(grid)
    return result


def enplus_holding_rows(rows):
    start = next(i for i, row in enumerate(rows) if row[:1] == ["ДИСКОНТ ЗА ХОЛДИНГ"])
    end = next(i for i in range(start + 1, len(rows))
               if rows[i] and str(rows[i][0]).startswith("CC  (средняя по дисконту)"))
    return [
        ["EV/EBITDA энерго", rows[start - 1][1]],
        *[["Сценарий дисконта", *row[:4]] for row in rows[start + 1:end]
          if row and isinstance(row[0], (int, float)) and len(row) >= 4],
        ["Средняя по дисконтам", *rows[end][3:5]],
    ]
def construction_grids(grids):
    summary = grids["средние"]
    header = next(i for i, row in enumerate(summary) if "Целевая цена*" in row)
    companies = {name.casefold() for name in grids if name != "средние"}
    result = {"средние": [row[:11] for row in summary[header + 1:]
                           if row and str(row[0]).rstrip("*").casefold() in companies]}
    result["Примечания к сводной"] = construction_overview_notes(summary)
    note = next((row[0].removeprefix("* ").strip() for row in summary
                 if row and str(row[0]).startswith("* Для расчета")), "")
    for name, rows in grids.items():
        if name == "средние":
            continue
        header = rows[0]
        columns = [i for i, value in enumerate(header) if i < 2 or value not in ("", None)]
        period = lambda value: ("LTM" if str(value).startswith("LTM") else
                                re.sub(r"\s+", "", value.rstrip("*")) if isinstance(value, str) and
                                re.fullmatch(r"[12]\s*П\s*20\d{2}\*?", value) else
                                value.rstrip("*") if isinstance(value, str) and re.fullmatch(r"20\d{2}\*", value)
                                else value)
        mult = next(i for i, row in enumerate(rows) if row[:1] == ["Мультипликаторы"])
        forecast = next((i for i, row in enumerate(rows) if row[:1] == ["Мультипликаторный прогноз"]), len(rows))
        mult_end = next((i for i in range(mult + 1, forecast) if not rows[i] or not rows[i][0]), forecast)
        grid = [[period(header[i]) for i in columns]]
        for row in rows[1:mult_end]:
            if not row or not row[0]:
                grid.append([])
                continue
            grid.append([row[i] if i < len(row) else "" for i in columns])
        grid.append(["Мультипликаторный прогноз"])
        if forecast < len(rows):
            end = next((i for i in range(forecast + 1, len(rows)) if not rows[i] or not rows[i][0]), len(rows))
            grid.extend(row[:3] for row in rows[forecast + 1:end])
            total = next((i for i in range(end, len(rows)) if "ИТОГОВАЯ СС" in rows[i]), None)
            if total is not None:
                grid.extend([[], ["Сценарии итоговой оценки", *rows[total + 1][1:3]],
                             ["Итоговые цели", *rows[total + 2][1:3]]])
        target_note = APRI_VALUATION_NOTE if name == "Апри" else note
        if target_note:
            grid.append(["Комментарий к целевой цене", target_note])
        result[name] = trim_grid(grid)
    return result


def electricity_grids(grids):
    summary_end = 10 if "Ленэнерго" in grids else 8
    result = {"Средние": [row[:13] for row in grids["Средние"][2:summary_end]]}
    for name, rows in grids.items():
        if name == "Средние":
            continue
        header = rows[0]
        forecast = next(i for i, row in enumerate(rows) if row and row[0] == "Мультипликаторный прогноз")
        total = next(i for i, row in enumerate(rows) if any(str(v).startswith("ИТОГОВАЯ СС") for v in row))
        column = next(i for i, v in enumerate(rows[total]) if str(v).startswith("ИТОГОВАЯ СС"))
        periods = rows[total + 1][column:]
        targets = rows[total + 2][column:column + len(periods)]
        grid = [header]
        for row in rows[1:forecast]:
            grid.append([row[0], *(v if isinstance(v, (int, float)) else "" for v in row[1:len(header)])]
                        if row and row[0] else [])
        grid.append(["Мультипликаторный прогноз"])
        width = 2 + sum(str(v).startswith("Прогноз") for v in header)
        for row in rows[forecast + 1:total + 3]:
            grid.append(row[:width] if row and row[0] else [])
        grid.extend([[], ["Сценарии итоговой оценки", *periods], ["Итоговые цели", *targets]])
        for i in range(total + 3, len(rows) - 1):
            if rows[i] and str(rows[i][0]).lower().startswith("сс дивидендным методом") and rows[i + 1][:1] == ["Целевая цена"]:
                grid.extend([["Периоды дивидендной оценки", *rows[i][1:3]],
                             ["Цели дивидендным методом", *rows[i + 1][1:3]]])
                break
        if name == "ФСК Россети":
            note = next((row[0] for row in rows[total + 3:] if row and str(row[0]).startswith("Государство")), "")
            if note:
                grid.append(["Комментарий к целевой цене", note])
        if name == "Юнипро":
            note = next((row[0] for row in rows[total + 3:] if row and str(row[0]).startswith("Последний полный отчет")), "")
            if note:
                grid.append(["Комментарий к целевой цене", note])
        if name == "ЭН+":
            grid.extend(enplus_holding_rows(rows))
        if name == "ЭЛ5энерго":
            dividend = next(row for row in rows if row and str(row[0]).startswith("дивиденды на акцию"))
            if len(dividend) >= len(header) and isinstance(dividend[len(header) - 1], str):
                grid.append(["Комментарий к дивидендам", dividend[len(header) - 1]])
        result[name] = trim_grid(grid)
    return result


def build_rsbu(cfg, local_dir=None):
    """РСБУ из репозитория ip-banks (data/summary.csv и data/monthly.csv) — Google не нужен."""
    import csv, io, urllib.request

    def load(name):
        if local_dir:
            return (Path(local_dir) / name).read_text(encoding="utf-8")
        with urllib.request.urlopen(cfg["csv_base"] + name, timeout=60) as r:
            return r.read().decode("utf-8")

    def num(v):
        if v in ("", None):
            return ""
        try:
            f = float(v)
            return int(f) if f.is_integer() and "." not in v else f
        except ValueError:
            return v

    def rows(name):
        return [{k: (num(v) if k not in ("bank", "ticker", "month", "light", "verdict", "profit_ytd_note") and not k.startswith("s_") else v)
                 for k, v in r.items()} for r in csv.DictReader(io.StringIO(load(name)))]

    summary = rows("summary.csv")
    for r in summary:
        r["month"] = r["month"] + "-01" if len(r["month"]) == 7 else r["month"]
    mon = rows("monthly.csv")
    head = [h for h in mon[0].keys() if h not in ("regnum", "bank", "ticker")] if mon else []
    monthly = {"cols": head, "banks": {}}
    for r in mon:
        r["month"] = r["month"] + "-01" if len(r["month"]) == 7 else r["month"]
        monthly["banks"].setdefault(r["bank"], []).append([r.get(h, "") for h in head])
    for k in monthly["banks"]:
        monthly["banks"][k].sort(key=lambda x: x[0], reverse=True)
    return {"month": summary[0]["month"] if summary else "", "summary": summary, "monthly": monthly}


def build_clock(src, cfg):
    """Лист «Тест» в таблице «Инвест-часы»: 10 ответов (столбец «Ваш ответ»), дата и галочка ОК.
    Публикуем только когда ОК отмечен и все 10 ответов заполнены; иначе на сайте остаются прошлые часы."""
    g = src.grids(cfg["spreadsheet_id"], [cfg["sheet"]])[cfg["sheet"]]
    hr = next(i for i, r in enumerate(g) if "Ваш ответ" in [str(x).strip() for x in r])
    col = [str(x).strip() for x in g[hr]].index("Ваш ответ")
    answers = [str((g[r] + [""] * (col + 1))[col]).strip().upper()[:1] for r in range(hr + 1, hr + 11)]

    def value(label):
        for r in g:
            if r and str(r[0]).strip().lower().startswith(label):
                return r[1] if len(r) > 1 else ""
        return ""

    ok = value("ок")
    if not (ok is True or str(ok).strip().lower() in ("true", "истина", "ок", "ok", "да", "1")):
        return None
    if not all(a in "ABCD" and a for a in answers):
        return None
    date = value("дата обновления")
    if isinstance(date, (int, float)) and date:
        date = (dt.date(1899, 12, 30) + dt.timedelta(days=int(date))).strftime("%d.%m.%Y")
    if not str(date).strip():  # дату не поставили — берём сегодняшнюю (Москва)
        date = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=3)).strftime("%d.%m.%Y")
    res = {"date": str(date), "answers": answers, "comment": str(value("комментарий") or "")}
    manual = parse_hour(value("время вручную"))
    if manual is not None:
        res["hour"] = manual
    return res


def parse_hour(v):
    """«5», «5:00», «4:30», «4,5» или время из ячейки → часы на циферблате 0–12. Пусто → None."""
    if v in ("", None):
        return None
    if isinstance(v, (int, float)):
        h = v * 24 if 0 < v < 1 else float(v)          # ячейка-время хранится как доля суток
    else:
        s = str(v).strip().replace(",", ".")
        m = re.match(r"^(\d{1,2})(?:[:.](\d{1,2}))?$", s) if ":" in s else None
        if m:
            h = int(m.group(1)) + int(m.group(2) or 0) / 60
        else:
            try:
                h = float(s)
            except ValueError:
                return None
    h = h % 12
    return round(h, 4)


def write_json(path, obj, now, compact=True):
    """Пишем файл; если данные не изменились — сохраняем прежнюю метку updated (тогда git не видит изменений)."""
    path = Path(path)
    if path.exists():
        try:
            old = json.loads(path.read_text(encoding="utf-8"))
            if {k: v for k, v in old.items() if k != "updated"} == {k: v for k, v in obj.items() if k != "updated"}:
                return False
        except Exception:
            pass
    obj["updated"] = now
    txt = json.dumps(obj, ensure_ascii=False, separators=(",", ":")) if compact else json.dumps(obj, ensure_ascii=False, indent=1)
    path.write_text(txt, encoding="utf-8")
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--xlsx", help="папка с выгрузками <spreadsheet_id>.xlsx вместо Google API")
    ap.add_argument("--rsbu-local", help="папка data/ репозитория ip-banks вместо загрузки с GitHub")
    ap.add_argument("--out", default="site/data")
    a = ap.parse_args()
    if a.xlsx:
        src = XlsxSource(a.xlsx)
    elif os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON"):
        src = SheetsSource()      # закрытые таблицы + сервисный аккаунт
    else:
        src = ExportSource()      # таблицы, открытые по ссылке на просмотр
    out = Path(a.out)
    (out / "sectors").mkdir(parents=True, exist_ok=True)
    now = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")

    changed = False
    catalog = {"sectors": []}
    for s in CONFIG["sectors"]:
        entry = {k: s[k] for k in ("id", "name") if k in s}
        entry["active"] = bool(s.get("active"))
        if s.get("spreadsheet_id"):
            try:
                changed |= write_json(out / "sectors" / f"{s['id']}.json", build_sector(src, s), now)
            except Exception as e:  # таблица недоступна — на сайте остаются прошлые данные
                print(f"WARN {s['id']}: {e}")
        catalog["sectors"].append(entry)

    if CONFIG.get("rsbu"):
        try:
            changed |= write_json(out / "rsbu.json", build_rsbu(CONFIG["rsbu"], a.rsbu_local), now)
        except Exception as e:
            print(f"WARN rsbu: {e}")

    if CONFIG.get("clock"):
        try:
            ck = build_clock(src, CONFIG["clock"])
        except Exception as e:
            print(f"WARN clock: {e}"); ck = None
        if ck:  # без галочки ОК файл не трогаем — на сайте остаются прошлые часы
            changed |= write_json(out / "clock.json", ck, now, compact=False)

    # каталог: метка времени = момент последнего изменения любых данных
    cat_path = out / "catalog.json"
    prev = json.loads(cat_path.read_text(encoding="utf-8")) if cat_path.exists() else {}
    if changed or prev.get("sectors") != catalog["sectors"]:
        catalog["updated"] = now
        cat_path.write_text(json.dumps(catalog, ensure_ascii=False, indent=1), encoding="utf-8")
    print("ok", now)


if __name__ == "__main__":
    sys.exit(main())
