import React, { Component } from "react";
import { Segment, Button, Image } from "semantic-ui-react";

export default class MetaMaskGuide extends Component {
  render() {
    return (
      <Segment
        placeholder
        textAlign="center"
        style={{
          alignSelf: "center",
          justifySelf: "center",
          maxWidth: "800px",
          margin: "auto",
          marginTop: "100px",
        }}
      >
        <Image
          src="https://cdn.worldvectorlogo.com/logos/metamask.svg"
          width="200px"
          centered
        />

        <h1>Oups !.. Il semble que vous n'ayez pas l'extension MetaMask.</h1>
        <h2>Veuillez la telecharger pour continuer.</h2>
        <p>
          Apres la configuration de MetaMask, creez un compte sur le reseau de
          test <b>Rinkeby</b>.
        </p>
        <a href="https://chrome.google.com/webstore/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en">
          <Button color="teal">Telecharger l'extension MetaMask</Button>
        </a>
      </Segment>
    );
  }
}
