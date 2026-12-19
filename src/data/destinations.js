const u = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`
export const destinations = [
 { slug:'bali', name:'Bali', country:'Indonesia', price:699, cats:['beach','cultural'], size:'tall', img:u('photo-1537996194471-e657df975ab4'),
   blurb:'A tropical paradise of lush landscapes, serene temples and vibrant culture.', best:'Apr – Oct', highlights:['Tegallalang rice terraces','Uluwatu Temple','Ubud monkey forest'] },
 { slug:'santorini', name:'Santorini', country:'Greece', price:1299, cats:['beach','luxury'], size:'wide', img:u('photo-1570077188670-e3a8d69ac5ff'),
   blurb:'Iconic sunsets, whitewashed villages and stunning sea views.', best:'May – Oct', highlights:['Oia sunset','Caldera boat trip','Red Beach'] },
 { slug:'kyoto', name:'Kyoto', country:'Japan', price:1149, cats:['cultural'], size:'small', img:u('photo-1493976040374-85c8e12f0c0e'),
   blurb:'A timeless blend of tradition, culture and natural beauty.', best:'Mar – May, Oct – Nov', highlights:['Fushimi Inari','Kinkaku-ji','Arashiyama'] },
 { slug:'swiss-alps', name:'Swiss Alps', country:'Switzerland', price:1899, cats:['mountain','luxury'], size:'small', img:u('photo-1531366936337-7c912a4589a7'),
   blurb:'Breathtaking mountains, alpine lakes and charming villages.', best:'Jun – Sep, Dec – Mar', highlights:['Matterhorn views','Jungfrau railway','Lake Lucerne'] },
 { slug:'amalfi-coast', name:'Amalfi Coast', country:'Italy', price:1499, cats:['beach','luxury'], size:'small', img:u('photo-1533105079780-92b9be482077'),
   blurb:'Dramatic cliffs, colourful towns and Mediterranean charm.', best:'May – Sep', highlights:['Positano','Path of the Gods','Ravello gardens'] },
 { slug:'cappadocia', name:'Cappadocia', country:'Turkey', price:1099, cats:['mountain','cultural'], size:'small', img:u('photo-1641128324972-af3212f0f6bd'),
   blurb:'A unique landscape of valleys, cave homes and sunrise flights.', best:'Apr – Jun, Sep – Nov', highlights:['Hot-air balloon flight','Göreme open-air museum','Cave hotels'] }
]
export const kyotoWide = u('photo-1528360983277-13d401cdc186', 1800)
export const journal = [
 { title:'10 Beautiful Places to Visit in Bali', cat:'Destination', time:'6 min read', img:u('photo-1518548419970-58e3b4079ab2',900), text:'From lush rice terraces to stunning beaches, explore Bali\u2019s most unforgettable spots.' },
 { title:'A Complete Guide to Exploring Switzerland', cat:'Travel guide', time:'8 min read', img:u('photo-1530122037265-a5f1f91d3b99',900), text:'Plan your perfect Swiss adventure with scenic routes, must-visit places and travel tips.' },
 { title:'Experiencing the Culture of Japan', cat:'Culture', time:'7 min read', img:u('photo-1528164344705-47542687000d',900), text:'A journey through Japan\u2019s rich traditions, modern wonders and unique cultural experiences.' }
]
