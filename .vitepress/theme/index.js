import Layout from './Layout.vue'
import PostList from './components/PostList.vue'
import PostArchive from './components/PostArchive.vue'
import SearchResults from './components/SearchResults.vue'
import './styles/custom.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('PostList', PostList)
    app.component('PostArchive', PostArchive)
    app.component('SearchResults', SearchResults)
  }
}
