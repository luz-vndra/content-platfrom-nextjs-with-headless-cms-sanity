export default function BlogContent({ content }: { content: any }) {
  return (
    <div>
      {/* temporary fallback */}
      <pre>{JSON.stringify(content, null, 2)}</pre>
    </div>
  )
}