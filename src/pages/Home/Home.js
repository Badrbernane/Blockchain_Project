import React, { Component } from "react";
import "./Home.css";
import { Header } from "semantic-ui-react";

export default class Home extends Component {
  render() {
    return (
      <div className="home">
        <Header as="h1" className="home-title">
          Bienvenue sur <span>SECMED</span>
        </Header>
        <div className="home-video-frame">
          <video
            className="home-video"
            autoPlay
            muted
            loop
            playsInline
            controls
          >
            <source src="/media/secmed-intro.mp4" type="video/mp4" />
            Votre navigateur ne supporte pas la video HTML5.
          </video>
        </div>
      </div>
    );
  }
}
