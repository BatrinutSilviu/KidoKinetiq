import { groq } from 'next-sanity'

export const postsQuery = groq`*[_type == "post"] | order(publishedAt desc) {
  _id, _updatedAt, title, slug, publishedAt, excerpt, mainImage, categories
}`

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id, _updatedAt, title, slug, publishedAt, excerpt, mainImage, body, categories
}`

export const servicesQuery = groq`*[_type == "service"] | order(category->order asc, order asc) {
  _id, title, "category": category->title, description, icon, price, duration, sessions, observations, available
}`

export const teamQuery = groq`*[_type == "teamMember"] | order(order asc) {
  _id, name, role, bio, photo, experienta, gender
}`

export const testimonialsQuery = groq`*[_type == "testimonial"] {
  _id, name, relation, text, rating
}`

export const patientAppointmentsByTokenQuery = groq`*[_type == "patient" && accessToken == $accessToken][0] {
  _id, name,
  "appointments": *[_type == "appointment" && references(^._id)] | order(date asc) {
    _id, date, duration, location, status,
    "service": service->{ title, icon }
  }
}`
