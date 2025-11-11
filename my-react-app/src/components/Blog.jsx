
import "./style.css";

function Blog(){

    return(
        
        <div className="container">
            <main>
                <img src="/public/illustration-article.svg" alt="blog-photo" />
                 <button>Learning</button>
    <p className="date">Published 21 Dec 2023</p>
    <h1>HTML & CSS foundations</h1>
    <p className="description">These languages are the backbone of every website, defining structure, content, and.Presentation.</p>
    <img src="/public/image-avatar.webp" alt="Profile picture" className="pro-photo"/>
    <p className="name">Greg Hooper</p>
    
            </main>
        </div>
        
    )
}

export default Blog;