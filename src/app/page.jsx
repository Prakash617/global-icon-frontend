import HomeClient from "@/components/HomeClient";
import { apiGet } from "@/lib/api";

export const revalidate = 60;

export default async function HomePage() {
  let initialData = null;
  try {
    initialData = await apiGet("/home/");
  } catch {
    initialData = null;
  }
  return <HomeClient initialData={initialData} />;
}
