import { Link } from "react-router-dom";
import { Callout } from "../ui/Callout.jsx";
import { Container } from "../ui/Container.jsx";
import { PageIntro } from "../ui/PageIntro.jsx";
import { findPhoto } from "../../data/media.js";
import "./SuperstarCampPage.css";

const campPhoto = findPhoto("fbn-community-photo-013.webp");
const introPhoto = findPhoto("fbn-community-photo-032.webp");

function SuperstarCampPage() {
  return (
    <>
      <PageIntro
        eyebrow="An FBNI programme"
        title="THE SUPER STAR CAMP"
        copy="This is a divine vision God gave to the vision bearer to train footballers to become football evangelists."
        image={introPhoto?.src}
      />
      <section className="camp-feature">
        <div className="camp-image">
          <img
            src={campPhoto?.src}
            alt="A coach leads young footballers through a training session on the pitch"
          />
        </div>
        <Container className="camp-copy-wrap">
          <div className="camp-copy">
            <p className="section-eyebrow">THE SUPER STAR CAMP</p>
            <h2>
              Footballers for
              <br />
              <em>soul winning.</em>
            </h2>
            <p>
              This camp will become a place where footballers are trained in the
              word at the end of their current season, before they return back
              to their various clubs. They are in the camp with their families
              to learn and understand the heart of God towards soul winning.
            </p>
            <Link className="camp-contact-link" to="/contact">
              Register your interest <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Container>
      </section>
      <section className="camp-values">
        <Container>
          <p className="section-eyebrow">At the heart of camp</p>
          <div className="camp-value-list">
            {["Football evangelism", "Faith & family", "Soul winning"].map(
              (item, index) => (
                <div key={item}>
                  <span>0{index + 1}</span>
                  <strong>{item}</strong>
                </div>
              ),
            )}
          </div>
        </Container>
      </section>
      <Callout />
    </>
  );
}

export default SuperstarCampPage;
