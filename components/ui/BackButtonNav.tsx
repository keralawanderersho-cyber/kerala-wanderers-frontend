import BackButton from './BackButton'

const BackButtonNav = () => {
  return (
      <div>
        <BackButton heading="My Requests" />

        <div className="flex">
          <div className="w-full h-0.5 bg-linear-to-l from-[#726C6C] to-transparent mt-5" />
          <div className="w-full h-0.5 bg-linear-to-r from-[#726C6C] to-transparent mt-5" />
        </div>
      </div>
  )
}

export default BackButtonNav
