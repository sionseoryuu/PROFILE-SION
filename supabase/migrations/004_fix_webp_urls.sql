-- ============================================================
-- SION SEORYU V5.1 — Fix Legacy Local Image Extensions to .webp
-- Run safely in Supabase SQL Editor. Non-destructive.
-- Updates only local /images/*.png|jpg|jpeg paths to .webp.
-- External URLs (https://...) are left untouched.
-- ============================================================

update gallery_items
set image_url = regexp_replace(image_url, '^(/images/[^?#]+)\.(png|jpe?g)([?#].*)?$', '\1.webp\3', 'i')
where image_url ~* '^/images/[^?#]+\.(png|jpe?g)([?#].*)?$';

update profiles
set character_image_url = regexp_replace(character_image_url, '^(/images/[^?#]+)\.(png|jpe?g)([?#].*)?$', '\1.webp\3', 'i')
where character_image_url ~* '^/images/[^?#]+\.(png|jpe?g)([?#].*)?$';

update products
set cover_image = regexp_replace(cover_image, '^(/images/[^?#]+)\.(png|jpe?g)([?#].*)?$', '\1.webp\3', 'i')
where cover_image ~* '^/images/[^?#]+\.(png|jpe?g)([?#].*)?$';

update portfolio_projects
set cover_image = regexp_replace(cover_image, '^(/images/[^?#]+)\.(png|jpe?g)([?#].*)?$', '\1.webp\3', 'i')
where cover_image ~* '^/images/[^?#]+\.(png|jpe?g)([?#].*)?$';

update activities
set cover_image = regexp_replace(cover_image, '^(/images/[^?#]+)\.(png|jpe?g)([?#].*)?$', '\1.webp\3', 'i')
where cover_image ~* '^/images/[^?#]+\.(png|jpe?g)([?#].*)?$';

update site_settings
set setting_value = jsonb_set(
  setting_value,
  '{hero_bg}',
  to_jsonb(
    regexp_replace(setting_value->>'hero_bg', '^(/images/[^?#]+)\.(png|jpe?g)([?#].*)?$', '\1.webp\3', 'i')
  )
)
where setting_key = 'home'
  and setting_value->>'hero_bg' ~* '^/images/[^?#]+\.(png|jpe?g)([?#].*)?$';
