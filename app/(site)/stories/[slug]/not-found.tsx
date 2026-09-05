import { EntityNotFound } from "@/components/content/entity-not-found";
import { getAllStories } from "@/services";

export default async function StoryNotFound() {
  const stories = await getAllStories();

  return (
    <EntityNotFound
      entityLabel="Cerita"
      indexHref="/stories"
      indexLabel="Lihat semua cerita"
      recoveryLinks={stories.map((story) => ({
        href: `/stories/${story.slug}`,
        label: story.title,
      }))}
    />
  );
}
