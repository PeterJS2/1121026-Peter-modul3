export type UserInfo = {
  id: string;
  name: string;
  email?: string;
  // dan seterusnya disesuaikan dengan respon API
};

export type Post = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  status: string;
  user: {
    name: string;
  };
  userId: string;
};
