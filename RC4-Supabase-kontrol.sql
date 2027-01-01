-- Önce mevcut izinleri inceleyin; bu sorgu veri değiştirmez.
select policyname, cmd, roles, qual, with_check from pg_policies where schemaname='public' and tablename='bina_kayitlari';
select id,bina_id,veri->>'unit' as daire_id,veri->>'author' as yazar_id,veri->>'status' as durum from public.bina_kayitlari where tur='sikayet';
