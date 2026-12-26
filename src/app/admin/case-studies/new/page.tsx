import CaseStudyForm from '../../_components/CaseStudyForm'

export default function NewCaseStudyPage() {
  return <CaseStudyForm heading="New Case Study" submitUrl="/api/admin/case-studies" method="POST" />
}
