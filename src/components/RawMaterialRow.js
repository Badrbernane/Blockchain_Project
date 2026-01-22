import React, { Component } from "react";
import { Table } from "semantic-ui-react";
import AddressText from "./AddressText";

export default class RawMaterialRow extends Component {
  render() {
    const { Row, Cell } = Table;
    const { index, rawPackage } = this.props;
    return (
      <Row>
        <Cell>{index + 1}</Cell>
        <Cell>{rawPackage.ownerName}</Cell>
        <Cell>{rawPackage.location}</Cell>
        <Cell>{rawPackage.description}</Cell>
        <Cell>{rawPackage.quantity}</Cell>
        <Cell>
          <AddressText address={rawPackage.transporter} />
        </Cell>
        <Cell>
          <AddressText address={rawPackage.manufacturer} />
        </Cell>
        <Cell>
          <AddressText address={rawPackage.rawPackageAddress} />
        </Cell>
      </Row>
    );
  }
}
