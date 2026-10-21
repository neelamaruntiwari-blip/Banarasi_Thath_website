// Owner-editable menu data. Replace placeholder prices and verify stories before publishing.
export type MenuItem = { id: string; name: string; category: string; description: string; price: string; image: string; tags: string[]; featured: boolean; story: string };
export const menu: MenuItem[] = [
  { id: "tamatar-chaat", name: "Banarasi Tamatar Chaat", category: "Chaat Ki Gali", description: "A bright, tangy Banarasi-style chaat experience.", price: "₹---", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85", tags: ["Chatpata", "Banarasi Special"], featured: true, story: "[OWNER-EDITABLE: add verified dish story.]" },
  { id: "palak-patta", name: "Palak Patta Chaat", category: "Chaat Ki Gali", description: "Crisp leaf chaat with layered textures.", price: "₹---", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=85", tags: ["Crispy", "Light"], featured: true, story: "[OWNER-EDITABLE: add verified dish story.]" },
  { id: "imarti", name: "Banarasi Kesar Malai Imarti", category: "Meetha", description: "A saffron-kissed sweet moment.", price: "₹---", image: "https://images.unsplash.com/photo-1605196560547-1c860289f66d?auto=format&fit=crop&w=1200&q=85", tags: ["Meetha"], featured: true, story: "[OWNER-EDITABLE: add verified dish story.]" }
];
