import CategoryForm from '@/features/habits/presentation/components/CategoryForm';
import DeleteCategoryDialog from '@/features/habits/presentation/components/DeleteCategoryDialog';
import type {CategoryEditor} from '@/features/habits/presentation/hooks/useCategoryEditor';
import {CATEGORY_FLOW} from '@/features/habits/presentation/types/category';

// Render this beside the habit form, not inside it: a nested form's submit event
// would bubble through the React tree and submit the habit too.
const CategoryFlowDialogs = ({editor}: {editor: CategoryEditor}) => {
  const {flow, openSelector, close} = editor;

  switch (flow?.step) {
    case CATEGORY_FLOW.CREATE:
      return <CategoryForm onBack={openSelector} onClose={close} onSave={editor.create} />;
    case CATEGORY_FLOW.EDIT:
      return (
        <CategoryForm
          category={flow.category}
          onBack={openSelector}
          onClose={close}
          onSave={(name) => editor.rename(flow.category, name)}
        />
      );
    case CATEGORY_FLOW.DELETE:
      return (
        <DeleteCategoryDialog
          category={flow.category}
          onBack={openSelector}
          onClose={close}
          onDelete={() => editor.remove(flow.category)}
        />
      );
    default:
      return null;
  }
};

export default CategoryFlowDialogs;
