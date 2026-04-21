export interface Post {
  _id: string;
  title: string;
  slug: {
    current: string;
  };

  publishedAt: string;

  // ✅ NEW
  mainImage?: {
    asset: {
      _ref: string;
      _type: string;
    };
  };
  content: any;
}