import InsightForm from '../../_components/InsightForm'

export default function NewInsightPage() {
  return <InsightForm heading="New Insight" submitUrl="/api/admin/posts" method="POST" />
}
