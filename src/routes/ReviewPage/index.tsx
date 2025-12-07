import CarCardContainer from "../../Components/CarCardContainer";
import CommentsSection from "../../Components/CommentsSection";
import Footer from "../../Components/Footer";
import Header from "../../Components/Header";

export default function ReviewPage() {
  return (
    <>
      <body>
        <Header />
        <main>
          <CarCardContainer />
          <CommentsSection />
        </main>
        <Footer />
      </body>
    </>
  );
}
