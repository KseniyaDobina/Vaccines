export type Vaccination = {
  id: number;
  name: string;
  dose: string;
  date: string;
  clinic: string;
  status: "done" | "upcoming";
  tone: "coral" | "violet" | "mint" | "blue";
};

export type Profile = {
  fullName: string;
  email: string;
  birthday: string;
};
