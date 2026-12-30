const photo = (id: string) => `https://images.unsplash.com/${id}?q=80&w=1600&auto=format&fit=crop`;

// Change a page's banner picture here (a file in /public also works, e.g. "/assets/about.jpg")
export const bannerImages = {
  about: photo("photo-1517245386807-bb43f82c33c4"),
  services: photo("photo-1544197150-b99a580bb7a8"),
  research: photo("photo-1543269865-cbf427effbad"),
  publications: photo("photo-1455390582262-044cdead277a"),
  portfolio: photo("photo-1600880292203-757bb62b4baf"),
  news: photo("photo-1454165804606-c3d57bc86b40"),
  contact: photo("photo-1600880292203-757bb62b4baf"),
  blog: photo("photo-1455390582262-044cdead277a"),
  join: photo("photo-1523050854058-8df90110c9f1"),
};

