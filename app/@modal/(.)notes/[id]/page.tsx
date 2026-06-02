import { fetchNoteById } from '@/lib/api';
import Modall from '@/components/ModalClient/Modall';
type Props = {
  params: Promise<{ id: string }>;
};

const NotePreview = async ({ params }: Props) => {
  const { id } = await params;
  const note = await fetchNoteById(id);

  return (
    <Modall>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
    </Modall>
  );
};

export default NotePreview;