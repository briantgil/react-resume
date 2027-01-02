import ContactBadge from "./ContactBadge.jsx";

function Footer() {
  let year = (new Date).getFullYear()

  return (
    <>
      <footer>
        <p>
          Copyright &copy; <span id="cp"> {year} </span> Brian T. Gil. All Rights Reserved. &nbsp;
          <ContactBadge />
        </p>
      </footer>
    </>
  )
}

export default Footer

