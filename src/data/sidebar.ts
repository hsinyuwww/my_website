import { LuUser, LuWrench, LuClapperboard, LuMusic } from "react-icons/lu";

export const sidebar = {
  userName: `[Your Name]`,
  profileImage: `https://github.com/shadcn.png`,
  sections: [
    {
      title: `About Me`,
      url: ``,
      icon: LuUser
    },
    {
      title: `Projects`,
      url: `projects`,
      icon: LuWrench
    },
    {
      title: `Movies`,
      url: `movies`,
      icon: LuClapperboard
    },
    {
      title: `Music`,
      url: `music`,
      icon: LuMusic
    }
  ]
};