// Replace the placeholders and set draft to false only after verifying the details.
// Materials accept {product: 'product-slug'} or {category: 'category-slug', brand: 'optional-brand-slug'}.
// Photos accept {src: '/images/projects/filename.jpg', alt: 'What the photo shows'}.
export const projects = [
  {
    draft: true,
    slug: 'project-draft-1',
    title: 'Project title 1',
    client: null,
    industry: '',
    city: '',
    year: null,
    materials: [],
    description: '',
    photos: [],
  },
  {
    draft: true,
    slug: 'project-draft-2',
    title: 'Project title 2',
    client: null,
    industry: '',
    city: '',
    year: null,
    materials: [],
    description: '',
    photos: [],
  },
  {
    draft: true,
    slug: 'project-draft-3',
    title: 'Project title 3',
    client: null,
    industry: '',
    city: '',
    year: null,
    materials: [],
    description: '',
    photos: [],
  },
]

export const publishedProjects = projects.filter(project => project.draft === false)
