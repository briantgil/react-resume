import headshot from '../assets/20251216-Brian Gil_CROP.jpg'

function Headshot() {

  return (
    <>
      <div>
        {/*<img src="https://picsum.photos/200/300" alt="test image" />*/}
        <img src={headshot} width="200" height="200" alt="headshot" />
        <h1>Brian T. Gil</h1>
      </div>
    </>
  )
}

export default Headshot
