"""Publish only the dashboard fields from the dividend forecast."""
from datetime import datetime, timezone, timedelta
from pathlib import Path
import json
import math

SHEET = '1ClU3UkpDa__LaEVljVYFP_AZle9d15VndTuwmWA9A6U'
RANGE = "'Дивиденд 2026'!A7:AH500"
BENCH = [
    ('Доходность 5-ти летних ОФЗ', 'Доходность 5-летних ОФЗ'),
    ('Прогноз ЦБ по КС', 'Прогноз ключевой ставки ЦБ (лето 2027)'),
    ('Прогноз. див. дох. IMOEX', 'Прогноз див. доходности IMOEX за 2026'),
    ('Ср. див. доходн. IMOEX', 'Средняя див. доходность IMOEX 2015–2026'),
]


def number(v):
    if type(v) not in (int, float) or not math.isfinite(v):
        raise ValueError('Некорректное число в прогнозе')
    return v


def build(rows):
    if [rows[0][i].strip() for i in (0,5,16,24,32,33)] != [
        'Тикер','Текущая цена','Всего (год)','Риск не выплаты/снижения выплаты (годовой дивиденд)',
        'Див. политика утверждена','Сектор']:
        raise ValueError('Изменились заголовки таблицы')
    bench = []
    for prefix, label in BENCH:
        row = next(r for r in rows if len(r)>1 and str(r[1]).startswith(prefix))
        bench.append(dict(benchmark=label, value=round(number(row[23])*100, 4)))
    divs = []
    policies = {}
    for row in rows[2:]:
        if not row:
            continue
        if len(row)>1 and row[1] == BENCH[0][0]:
            break
        r = row + [None]*34
        ticker = r[0]
        if not ticker or r[16] in (None, '', 'н/д'):
            continue
        total = number(r[16])
        if total <= 0:
            continue
        price = number(r[5])
        paid = sum(number(x) for x in r[17:20] if x not in ('', None))
        rest = number(r[20])
        if price <= 0 or abs(total-paid-rest)>1e-5 or abs(total/price-number(r[21]))>1e-6:
            raise ValueError('Не сходятся суммы или доходность')
        if any(str(r[i]).startswith('#') for i in (0,1,2,24,31,32,33)):
            raise ValueError('Ошибка в данных компании')
        name = r[1].strip().rstrip('*').strip()
        if ticker == 'X5' and name in ('X5 Ritаil', 'X5 Ritail'):
            name = 'X5 Retail'
        if name == 'Куйбышевазот (обычка)' and ticker == 'KAZTP':
            ticker = 'KAZT'
        policy = (r[31] or '').strip()
        if policy:
            policies[ticker] = policy
        divs.append(dict(company=name, ticker=ticker,
            group='Индекс Мосбиржи' if r[2]=='да' else 'Вне индекса',
            price=price, div_total_rub=total, div_paid_rub=paid, div_rest_rub=rest,
            total=100*total/price, paid=100*paid/price, remainder=100*rest/price,
            risk=int(bool(r[24])), policy=policy,
            policy_approved={'да':1,'нет':0}.get(r[32],-1), sector=r[33] or ''))
    for d in divs:
        if not d['policy'] and d['ticker'] in ('SNGSP','SBERP','KAZTP'):
            d['policy'] = policies.get(d['ticker'][:-1], '')
    if len(divs)<30 or len({d['company'] for d in divs})!=len(divs) or len({d['group'] for d in divs})!=2:
        raise ValueError('Неполная таблица или повтор названия')
    return dict(divs=divs, bench=bench,
                checked=datetime.now(timezone(timedelta(hours=3))).strftime('%d.%m.%Y %H:%M МСК'))


if __name__ == '__main__':
    from build_data import SheetsSource
    rows = SheetsSource().api.values().get(spreadsheetId=SHEET, range=RANGE,
        valueRenderOption='UNFORMATTED_VALUE').execute()['values']
    payload = build(rows)
    dest = Path('docs/data/dividends.json')
    tmp = dest.with_suffix('.tmp')
    tmp.write_text(json.dumps(payload, ensure_ascii=False, indent=2))
    tmp.replace(dest)
    print('Дивиденды, бумаг:',len(payload['divs']))
