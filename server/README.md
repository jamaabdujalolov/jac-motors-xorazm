# Server (Hetzner, jacxorazm.uz)

Server JAC MOTORS Andijon sayti bilan umumiy, lekin Xorazm sayti va uning ariza xizmati **alohida**.

- Sayt fayllari: `/var/www/jac-xorazm` (egasi: `xorazm` foydalanuvchisi). GitHub `main` dan har 5 daqiqada `git pull` (`xorazm` foydalanuvchisining crontab'i).
- Bu papka (`server/`) saytda ochilmaydi (Caddy 404 qaytaradi).
- Kirish: `ssh jac-xorazm` (faqat `/var/www/jac-xorazm` ga huquq). Xizmat va Caddy sozlamasi root orqali o'zgaradi.

## Fayllar
- `lead.py` — arizalarni qabul qilib amoCRM'ga yuboradi. Serverda: `/opt/jac-xorazm-lead/lead.py`, xizmat `jac-xorazm-lead`, port `127.0.0.1:8788`.
- `jac-xorazm-lead.service` — systemd xizmati (`/etc/systemd/system/jac-xorazm-lead.service`).

## Maxfiy sozlamalar
`/etc/jac-xorazm-lead.env` (faqat serverda, `chmod 600`, egasi root). Token GitHub'ga va sayt kodiga hech qachon yozilmaydi.

```
AMO_DOMAIN=
AMO_TOKEN=
AMO_PIPELINE_ID=
AMO_STATUS_ID=
AMO_TAGS=sayt,Xorazm
AMO_NAME_PREFIX=Xorazm · 
```

Voronka Andijon bilan umumiy (chinamotors1, voronka 8900998). Sdelka nomi "Xorazm · …" bilan boshlanadi va `Xorazm` tegi qo'yiladi — menejerlar filialni shundan ajratadi.

Tokenni qo'yish (serverda root sifatida, ekranda ko'rinmaydi):
```bash
read -rsp "Token: " T && sed -i "s|^AMO_TOKEN=.*|AMO_TOKEN=$T|" /etc/jac-xorazm-lead.env && unset T && systemctl restart jac-xorazm-lead && echo TAYYOR
```

## lead.py o'zgarsa
`git pull` uni faqat `/var/www/jac-xorazm` ga tushiradi — ishlab turgan nusxani yangilash uchun (root):
```bash
cp /var/www/jac-xorazm/server/lead.py /opt/jac-xorazm-lead/lead.py && systemctl restart jac-xorazm-lead
```

## Tekshirish
- Holat: `systemctl status jac-xorazm-lead`, jurnal: `journalctl -u jac-xorazm-lead -n 50`
- `curl -s https://jacxorazm.uz/api/health` → `{"ok": true, "amo": true}`
- Zaxira: `/var/lib/private/jac-xorazm-lead/leads.jsonl` (har ariza + amoCRM natijasi)
