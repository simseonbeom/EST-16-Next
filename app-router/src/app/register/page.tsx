import SignUpForm from "./SignUpForm"

function page() {

  return (
    <div>
      <h2>회원가입</h2>
      <div className="border border-amber-50 p-5 m-5 rounded">
        <SignUpForm></SignUpForm>
      </div>
    </div>
  )
}
export default page