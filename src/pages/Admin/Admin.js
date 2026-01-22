import React, { Component } from "react";
import { Table } from "semantic-ui-react";
import AllUsersRow from "../../components/AllUsersRow";
import Admin from "../../abis/Admin.json";
import { toast } from "react-toastify";

export default class Adminpage extends Component {
  state = {
    allusers: [],
  };

  componentDidMount = async () => {
    const web3 = window.web3;
    const networkId = await web3.eth.net.getId();
    const AdminData = await Admin.networks[networkId];
    if (AdminData) {
      const admin = await new web3.eth.Contract(Admin.abi, AdminData.address);
      const userCount = await admin.methods.getUsersCount().call();
      const allusers = await Promise.all(
        Array(parseInt(userCount))
          .fill()
          .map((ele, index) => admin.methods.getUserByIndex(index).call())
      );
      this.setState({ allusers });
    } else {
      toast.error("Le contrat Admin n'existe pas sur ce reseau !");
    }
  };

  renderRows = () => {
    return this.state.allusers?.map((user, index) => {
      return <AllUsersRow key={index} user={user} index={index} />;
    });
  };
  render() {
    const { Header, Row, Body, HeaderCell } = Table;
    return (
      <div>
        <h1>Tous les utilisateurs</h1>
        <Table>
          <Header>
            <Row>
              <HeaderCell>No.</HeaderCell>
              <HeaderCell>Nom</HeaderCell>
              <HeaderCell>Localisation</HeaderCell>
              <HeaderCell>Adresse Ethereum</HeaderCell>
              <HeaderCell>Role</HeaderCell>
              <HeaderCell>Reaffecter role</HeaderCell>
              <HeaderCell>Revoquer role</HeaderCell>
            </Row>
          </Header>
          <Body>{this.renderRows()}</Body>
        </Table>
      </div>
    );
  }
}
