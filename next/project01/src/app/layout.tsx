import type { Metadata } from "next";
import "@/styles/globals.scss";
import Header from "./components/Header";
import GuideChatbot from "./components/GuideChatbot";

export const metadata: Metadata = {
  title: "조선, 배움 | AI 역사 학습",
  description: "조선시대의 인물과 사건을 AI와 배우는 역사 학습",
};

type Props = {
    children : React.ReactNode
}

const RootLayout = ( {children} : Props ) =>{
   return (
     <html lang="ko">
          <body>
               <Header />
                {children}
                <GuideChatbot  />
          </body>
     </html>
   )
}

export default RootLayout
