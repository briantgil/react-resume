

function Footer() {
  let year = (new Date).getFullYear()

  return (
    <>
      <footer>
        <p>Copyright &copy; <span id="cp"> {year} </span> Brian T. Gil.</p>
      </footer>
    </>
  )
}

export default Footer


