import { Share2 } from "lucide-react"
import { MessageCircle } from "lucide-react"
import { Star } from "lucide-react"
import { EllipsisVertical } from "lucide-react"
import { MapPin } from "lucide-react"
import { Timer } from "lucide-react"
import { Calendar } from "lucide-react"
import { MoveUpRight } from "lucide-react"



const Card = (props) => {
  return (
    <div>
      <div className="card">
        <div className="logo-section" style={{backgroundColor:props.color}}>
            <h4>{props.companyName}</h4>
            <div className="logo">
                <img src={props.companyLogo} alt="" />
            </div>
            </div>

            <div className="job-details">
               <div className="txt">
                 <p className='type'>{props.type}</p>
                <p className='new-txt'>New</p>
               </div>
                <div className="job-for"><h1>{props.role}</h1></div>
            </div>

            <div className="middle">
                <div><h5 className="price">${props.pay}</h5></div>
                <div className="icons">
                    <a href="#"><Share2 color="#111" size={21} /></a>
                    <a href="#"><MessageCircle color="#111" size={21}/></a>
                    <a href="#"><Star color="#111"size={21} /></a>
                    <a href="#"><EllipsisVertical color="#111" size={21}/></a>
                </div>
            </div>

            <div className="detail">
                <p className="deatail-txt"><span><MapPin color="#111" size={13} /></span>{props.working}</p>
                <p className="deatail-txt"><span><Timer color="#111" size={13}/></span>{props.zone}</p>
                <p className="deatail-txt"><span><Calendar color="#111" size={13}/></span>{props.hours}</p>
            </div>

            <div className="tags">
                <p className="tag">{props.tag[0]}</p>
                <p className="tag">{props.tag[1]}</p>
                <p className="tag">{props.tag[2]}</p>
            </div>

            <div className="btn">
                <button>View Job <MoveUpRight color="#fff" size={20} /></button>
            </div>


      </div>
    </div>
  )
}

export default Card
