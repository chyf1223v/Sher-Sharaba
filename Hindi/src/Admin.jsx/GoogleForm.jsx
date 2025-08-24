import React from 'react'

function GoogleForm() {

       
  return (
  <>
          <div className="container">
      <h2>Google Form</h2>
      <iframe
        src="https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true"
        width="100%"
        height="600"
        frameBorder="0"
        title="Google Form"
      >
        Loading…
      </iframe>
    </div>
  </>
  )
}

export default GoogleForm