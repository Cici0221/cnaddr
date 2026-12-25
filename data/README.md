# Data files

## adcodes.csv

Province-, city- and county-level divisions with a representative
longitude and latitude. Copied unchanged from
[cpca](https://github.com/DQinYuan/chinese_province_city_area_mapper)
(`cpca/resources/adcodes.csv`, MIT License, Copyright (c) 2018 QinYuan Du).

The table reflects the divisions as of that project's last data update. Later
changes to the national list are not included yet.

## name_priors.csv

Twenty-six district names are used by more than one city (朝阳区, 南山区,
鼓楼区 and so on). When such a name appears with no province or city around it,
cnaddr has to pick one. This file records which one to prefer.

Each row is `name,adcode,count`. `count` is how many times that district was
selected *by context* when cnaddr was run over the 18,367 company addresses in
cpca's `tests/addr.csv`: only addresses where the district name directly
follows a recognized province or city were counted, so the count never depends
on the default choice itself.

The corpus is a list of company addresses, so the counts lean towards large
commercial cities. Candidates that never occurred are not listed and fall back
to adcode order. Callers who know better can pass `hints`.

## Regenerating the MoonBit tables

    moonx tools/gen_data.mbtx

rewrites `adcodes_table.mbt` and `name_priors_table.mbt` from the CSV files.
