import Comment from "../Comment";
import "./styles.css";

export default function CommentsSection() {
  return (
    <section id="comments">
      <div className="dsct-container">
        <h2>O que estão dizendo</h2>
        <Comment />
        <Comment />
        <Comment />
        <Comment />
        <Comment />
        <Comment />
      </div>
    </section>
  );
}
