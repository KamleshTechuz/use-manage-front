import { CONSTANT } from "../utils/constant"
import { getLocalUser } from "../utils/helper"

type TopbarPropsType = {
  collapsed: boolean
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>
}

const Topbar = ({ collapsed, setCollapsed }: TopbarPropsType) => {
  const { user } = getLocalUser()
  return (
    <>
      <button onClick={() => setCollapsed(!collapsed)} className='text-gray-700 hover:text-black text-xl'>
        {collapsed ? '☰' : '✕'}
      </button>
      <div className='flex items-center gap-2 font-semibold'>
        {
          user?.image_url ?
          <img src={CONSTANT.s3Url + user?.image_url} alt='profile' className='w-8 h-8 rounded-full object-cover' /> :
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold shadow-md">{user?.name.charAt(0)}</span>
        }
        {user?.name}
      </div>
    </>
  )
}

export default Topbar
