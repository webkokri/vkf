import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

// Search text and filter for a list page. ?q=name in the address fills the search box.
export default function useListSearch() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [filter, setFilter] = useState('All')
  return { query, setQuery, filter, setFilter }
}
