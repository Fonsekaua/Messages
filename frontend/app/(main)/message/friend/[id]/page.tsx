import MessageView from "@/src/view/messageView";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function App({ params }: Props) {
  const { id } = await params;

  return (
    <MessageView />
  );
}