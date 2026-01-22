import React, { Component } from "react";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";
import { toast } from "react-toastify";
import { Menu, Segment, Image, Label, Icon } from "semantic-ui-react";
import Admin from "../abis/Admin.json";
import { Link } from "react-router-dom";
import AddressText from "./AddressText";

class Navbar extends Component {
  state = { activeItem: "home", role: 0 };

  componentDidMount = async () => {
    const web3 = window.web3;
    const networkId = await web3.eth.net.getId();
    const AdminData = await Admin.networks[networkId];
    if (AdminData) {
      const admin = await new web3.eth.Contract(Admin.abi, AdminData.address);
      const role = await admin?.methods?.getRole(this.props?.account).call();
      this.setState({ role });
    } else {
      toast.error("Le contrat Admin n'existe pas sur ce reseau !");
    }
  };

  handleItemClick = (e, { name }) => this.setState({ activeItem: name });

  renderNavItems = (activeItem) => {
    return (
      <>
        {this.props.isOwner && (
          <>
            <Menu.Item
              as={Link}
              to="/"
              name="Tous les utilisateurs"
              active={activeItem === "Tous les utilisateurs"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/register-user"
              name="Creer un utilisateur"
              active={activeItem === "Creer un utilisateur"}
              onClick={this.handleItemClick}
            />
          </>
        )}
        {this.state.role === "1" && (
          <>
            <Menu.Item
              as={Link}
              to="/"
              name="Tous les lots de matiere premiere"
              active={activeItem === "Tous les lots de matiere premiere"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/new-raw-package"
              name="Creer"
              active={activeItem === "Creer"}
              onClick={this.handleItemClick}
            />
          </>
        )}

        {this.state.role === "2" && (
          <>
            <Menu.Item
              as={Link}
              to="/"
              name="Recuperer un colis"
              active={activeItem === "Recuperer un colis"}
              onClick={this.handleItemClick}
            />
          </>
        )}

        {this.state.role === "3" && (
          <>
            <Menu.Item
              as={Link}
              to="/"
              name="Tous les medicaments"
              active={activeItem === "Tous les medicaments"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/raw-packages-atmanufacturer"
              name="Recevoir lot de matiere premiere"
              active={activeItem === "Recevoir lot de matiere premiere"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/create-medicine"
              name="Creer"
              active={activeItem === "Creer"}
              onClick={this.handleItemClick}
            />
          </>
        )}

        {this.state.role === "4" && (
          <>
            <Menu.Item
              as={Link}
              to="/"
              name="Envoyer au detaillant"
              active={activeItem === "Envoyer au detaillant"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/receive-medicine"
              name="Recevoir medicament"
              active={activeItem === "Recevoir medicament"}
              onClick={this.handleItemClick}
            />
          </>
        )}

        {this.state.role === "5" && (
          <>
            <Menu.Item
              as={Link}
              to="/"
              name="Medicaments chez le detaillant"
              active={activeItem === "Medicaments chez le detaillant"}
              onClick={this.handleItemClick}
            />
            <Menu.Item
              as={Link}
              to="/sale-status"
              name="Mettre a jour statut de vente"
              active={activeItem === "Mettre a jour statut de vente"}
              onClick={this.handleItemClick}
            />
          </>
        )}
      </>
    );
  };

  render() {
    const { activeItem } = this.state;
    let roles = [
      "Aucun role",
      "Fournisseur",
      "Transporteur",
      "Fabricant",
      "Distributeur",
      "Detaillant",
      "Revoque",
    ];
    const roleIcons = [
      "minus circle",
      "warehouse",
      "truck",
      "industry",
      "sitemap",
      "shopping bag",
      "ban",
    ];
    const showNavActions = this.props.isOwner || Number(this.state.role) > 0;

    return (
      <>
        <Segment
          inverted
          style={{
            borderRadius: "0",
            background: "rgba(0, 128, 128,0.8)",
            marginTop: "14px",
          }}
        >
          <Menu inverted secondary>
          <Menu.Item style={{ marginRight: "30px" }}>
            <Image
              style={{
                position: "absolute",
                top: "-11px",
                width: "60px",
                borderRadius: "50%",
                marginRight: "25px",
              }}
              src="https://i.ibb.co/4wvqJNkB/Futuristic-Web3-medical-logo-design-1.png"
            />
          </Menu.Item>
          <Menu.Menu position="right">
              <Label style={{ color: "black", background: "white" }}>
                {this.props.isOwner ? (
                  <>
                    <Icon name="user shield" />
                    Administrateur
                  </>
                ) : (
                  <>
                    <Icon name={roleIcons[this.state.role]} />
                    {roles[this.state.role]}
                  </>
                )}
              </Label>
              &nbsp;&nbsp;&nbsp;
              <div style={{ color: "lightgray" }}>
                <em>
                  <small>
                    <AddressText address={this.props.account} />
                  </small>
                </em>
              </div>
            </Menu.Menu>
          </Menu>
        </Segment>
        {showNavActions && (
          <div className="app-navbar-actions">
            <Menu pointing secondary className="app-navbar-actions-menu">
              {this.renderNavItems(activeItem)}
            </Menu>
          </div>
        )}
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    eth_account: state.contracts.eth_account,
  };
};

export default withRouter(connect(mapStateToProps, {})(Navbar));
