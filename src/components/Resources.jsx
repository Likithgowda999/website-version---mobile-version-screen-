import ResourceCard from "./ResourceCard";

import {
FaBriefcase,
FaBlog,
FaFileAlt,
FaFolderOpen
} from "react-icons/fa";

export default function Resources(){

return(

<section>

<div className="grid">

<ResourceCard
icon={<FaBriefcase />}
title="Case Studies"
text="Real-world success stories from our clients."
/>

<ResourceCard
icon={<FaBlog />}
title="Blogs"
text="Expert insights and thought leadership."
/>

<ResourceCard
icon={<FaFileAlt />}
title="Whitepaper"
text="Comprehensive research and industry insights."
/>

<ResourceCard
icon={<FaFolderOpen />}
title="Use Case"
text="Real-world examples of business solutions."
/>

</div>

</section>

)

}