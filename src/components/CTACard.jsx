import { FaArrowUpRightFromSquare, FaHouse } from "react-icons/fa6"

const CTACard = ({ Icon, content }) => {
  return (
    <div className="cta flex relative bg-[#1A1A1E] rounded-md p-2 h-30 w-70">
      <div className="flex flex-col flex-5 justify-center items-center">
        <Icon className="text-[#9D84FF]"/>
        <span className="text-white/40">{content}</span>
      </div>
      <div className="flex arrow-icon align-top">
        <FaArrowUpRightFromSquare className="text-[#9D84FF] hover:text-[#9D84FF]/80 hover:cursor-pointer" />
      </div>
    </div>
  )
}

export default CTACard