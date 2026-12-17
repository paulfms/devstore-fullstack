import { Suspense } from 'react'
import SearchLoading from './loading'
import { SearchResults } from './results'

export default function Search() {
  return (
    <Suspense fallback={<SearchLoading />}>
      <SearchResults />
    </Suspense>
  )
}
