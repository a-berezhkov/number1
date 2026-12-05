import CategoryCreateForm from '../components/categories/CategoryCreateForm/CategoryCreateForm'
import CategoriesList from '../components/categories/CategoriesList/CategoriesList'

function CategoriesPage() {
  return (
    <>
    <h1>Категории </h1>
       <CategoryCreateForm />
       <CategoriesList />
    </>
  )
}

export default CategoriesPage