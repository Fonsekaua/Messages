type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function App({ params }: Props) {
  const { id } = await params;

  return <h1>ID do grupo: {id}</h1>;
}