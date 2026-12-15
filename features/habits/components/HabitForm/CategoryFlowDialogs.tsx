import CategoryForm from '@/features/habits/components/CategoryForm';
import DeleteCategoryDialog from '@/features/habits/components/DeleteCategoryDialog';
import type {CategoryEditor} from '@/features/habits/hooks/useCategoryEditor';
import {CATEGORY_FLOW} from '@/features/habits/types';

// Render this beside the habit form, not inside it: a nested form's submit event
// would bubble through the React tree and submit the habit too.
// Each dialog steps back to the category selector, which stays open beneath it.
const CategoryFlowDialogs = ({
  editor,
  onCloseSelector,
}: {
  editor: CategoryEditor;
  onCloseSelector: () => void;
}) => {
  const {flow, closeFlow} = editor;
  const close = () => {
    closeFlow();
    onCloseSelector();
  };

  switch (flow?.step) {
    case CATEGORY_FLOW.CREATE:
      return <CategoryForm onBack={closeFlow} onClose={close} onSave={editor.create} />;
    case CATEGORY_FLOW.EDIT:
      return (
        <CategoryForm
          category={flow.category}
          onBack={closeFlow}
          onClose={close}
          onSave={(name) => editor.rename(flow.category, name)}
        />
      );
    case CATEGORY_FLOW.DELETE:
      return (
        <DeleteCategoryDialog
          category={flow.category}
          onBack={closeFlow}
          onClose={close}
          onDelete={() => editor.remove(flow.category)}
        />
      );
    default:
      return null;
  }
};

export default CategoryFlowDialogs;
