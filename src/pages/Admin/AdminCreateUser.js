import React, { Component } from "react";
import "./Admin.css";
import { connect } from "react-redux";
import { toast } from "react-toastify";
import { Card, Form, Dropdown, Button, Message } from "semantic-ui-react";
import { withRouter } from "react-router-dom";

class Admin extends Component {
  state = {
    name: "",
    location: "",
    ethAddress: "",
    role: 0,
    errorMessage: "",
    loading: false,
  };

  roleOptions = [
    {
      key: "0",
      text: "Aucun role",
      value: "0",
    },
    {
      key: "1",
      text: "Fournisseur",
      value: "1",
    },
    {
      key: "2",
      text: "Transporteur",
      value: "2",
    },
    {
      key: "3",
      text: "Fabricant",
      value: "3",
    },
    {
      key: "4",
      text: "Distributeur",
      value: "4",
    },
    {
      key: "5",
      text: "Detaillant",
      value: "5",
    },
  ];

  handleChange = (e) => {
    e.preventDefault();
    this.setState({
      [e.target.id]: e.target.value,
    });
  };

  handleDropdownSelect = (e, data) => {
    this.setState({ role: data.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    this.setState({ loading: true, errorMessage: "" });
    const admin = this.props.admin;
    const { ethAddress, name, location, role } = this.state;
    const owner = await admin.methods.owner().call();
    if (owner !== this.props.eth_account) {
      this.setState({
        errorMessage: "Desole ! Vous n'etes pas l'administrateur !!",
        loading: false,
      });
      return;
    }
    try {
      await admin.methods
        .registerUser(ethAddress, name, location, role)
        .send({ from: this.props.eth_account });
      toast.success("Nouvel utilisateur enregistre avec succes !!!!");
      this.props.history.push("/");
      this.setState({ name: "", location: "", ethAddress: "", role: 0 });
    } catch (err) {
      this.setState({ errorMessage: err.message });
    }
    this.setState({ loading: false });
  };

  render() {
    return (
      <div className="admin app-form-page">
        <Card centered className="app-form-card">
          <Card.Content>
            <Card.Header centered>
              <h2>Enregistrer un nouvel utilisateur</h2>
            </Card.Header>
            <hr></hr>
            <br></br>
            <Card.Description>
              <Form
                onSubmit={this.handleSubmit}
                error={!!this.state.errorMessage}
              >
                <Form.Field>
                  <label htmlFor="name">Nom</label>
                  <input
                    id="name"
                    autoCorrect="off"
                    autoComplete="off"
                    value={this.state.name}
                    onChange={this.handleChange}
                  />
                </Form.Field>
                <Form.Field>
                  <label htmlFor="location">Localisation</label>
                  <input
                    id="location"
                    value={this.state.location}
                    onChange={this.handleChange}
                  />
                </Form.Field>
                <Form.Field>
                  <label htmlFor="ethAddress">Adresse Ethereum</label>
                  <input
                    id="ethAddress"
                    value={this.state.ethAddress}
                    onChange={this.handleChange}
                    placeholder="0x0"
                  />
                </Form.Field>
                <Form.Field>
                  <label>Selectionner un role</label>
                  <Dropdown
                    placeholder="Selectionner un role"
                    fluid
                    selection
                    options={this.roleOptions}
                    onChange={this.handleDropdownSelect}
                  />
                </Form.Field>
                <br></br>
                <Message
                  error
                  header="Oups !!"
                  content={this.state.errorMessage}
                />
                <hr></hr>
                <Button
                  color="teal"
                  floated="right"
                  type="submit"
                  loading={this.state.loading}
                >
                  Enregistrer
                </Button>
              </Form>
            </Card.Description>
          </Card.Content>
        </Card>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    admin: state.contracts.admin,
    eth_account: state.contracts.eth_account,
  };
};

export default withRouter(connect(mapStateToProps, {})(Admin));
