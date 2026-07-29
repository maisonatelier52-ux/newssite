import LatestNews from "../components/latestnews";
import FeaturedNews from "../components/featurednews";
import Technology from "../components/technology";
import HighlightSection from "../components/highlightsection";
import PopularArticleSection from "../components/populararticlesection";
import TopStories from "../components/topstories";
import { GrTechnology } from "react-icons/gr";


export default function Home(){

return(

<main>

<LatestNews />
<FeaturedNews />
<Technology/>
<HighlightSection/>
<PopularArticleSection/>
<TopStories/>


</main>

);

}