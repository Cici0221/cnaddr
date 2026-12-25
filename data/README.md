# Data files

Everything the library knows is generated from the files in this directory by
`moonx tools/gen_data.mbtx`, which writes `divisions_table.mbt`,
`history_table.mbt` and `name_priors_table.mbt` in the module root.

## divisions_2025.txt

The 3,212 province-, prefecture- and county-level division codes in force at
the end of 2025, one `code name` per line. Copied unchanged from
[yescallop/areacodes](https://github.com/yescallop/areacodes) (`data/2025.txt`,
CC0 1.0), which takes it from the national place-name database
(国家地名信息库).

## division_history.csv

Every code used since 1981 with the years it was in use and the codes that
took over its area. Copied from the same project (`result.csv`, CC0 1.0),
with the byte order mark removed. Its sources are the yearly code tables and
change notices of the Ministry of Civil Affairs; the column meanings are
described in that project's README.

The generator follows each retired record forward to the divisions in force.
A successor marked with a year took only part of the area in that year; such
successors are used only when no other successor is listed. When an area
ended up divided, the record points at the region directly above all the
parts and lists the parts. Retired prefectures, which the file gives no
successors for, are placed by where their counties went. 84 of the 3,612
retired records cannot be placed this way and are left out.

## coordinates_cpca.csv

A representative longitude and latitude per division, from
[cpca](https://github.com/DQinYuan/chinese_province_city_area_mapper)
(`cpca/resources/adcodes.csv`, MIT License, Copyright (c) 2018 QinYuan Du).
That table is older than the 2025 list, so a coordinate is used only when both
the code and the name are still the same; 3,069 divisions have one.

## name_priors.csv

Some district names are used by more than one city (朝阳区, 南山区, 鼓楼区
and so on). When such a name appears with no province or city around it,
cnaddr has to pick one.

Each row is `name,adcode,count`: how many times that district was selected
*by context* in the 16,937 company addresses of `testdata/cpca_reference.tsv`.
Only a district name that directly follows another recognized name is
counted, so a count never depends on the default it helps to decide. The file
is the output of

    moon run cmd/priors --release -- testdata/cpca_reference.tsv

The generator turns a name into a default only when the evidence is clear:
its leading candidate was meant at least 10 times and at least 5 times as
often as the runner-up. Other names fall back to adcode order.

The addresses were collected some years ago and are company addresses, so
the counts lean towards large commercial cities and say nothing about
districts created since. Callers who know better can pass `hints`.
