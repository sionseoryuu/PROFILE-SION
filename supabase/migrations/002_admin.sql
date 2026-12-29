create policy public_home on site_settings for select using(setting_key='home');
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('media','media',true,5242880,array['image/png','image/jpeg','image/webp']);
create policy media_admin on storage.objects for all using(bucket_id='media' and is_admin()) with check(bucket_id='media' and is_admin());
insert into social_links(platform,external_url,is_active,display_order) values
('TikTok','https://www.tiktok.com/@sionseoryuu',true,1),
('YouTube','https://youtube.com/@sionseoryuu',true,2),
('Instagram','https://www.instagram.com/sionseoryuu',true,3);
insert into donation_platforms(name,external_url,is_active) values('Sociabuzz','https://sociabuzz.com/sionseoryu/tribe',true);
