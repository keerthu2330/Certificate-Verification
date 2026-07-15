// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateVerification {
    struct Certificate {
        string studentName;
        string regNo;
        string department;
        string issuedBy;
        uint256 issueDate;
        string certHash;
    }

    mapping(string => Certificate) public certificates;

    event CertificateIssued(string regNo, string certHash);

    function issueCertificate(
        string memory _studentName,
        string memory _regNo,
        string memory _department,
        string memory _issuedBy,
        uint256 _issueDate,
        string memory _certHash
    ) public {
        certificates[_regNo] = Certificate(
            _studentName,
            _regNo,
            _department,
            _issuedBy,
            _issueDate,
            _certHash
        );

        emit CertificateIssued(_regNo, _certHash);
    }

    function verifyCertificate(string memory _regNo, string memory _certHash) public view returns (bool) {
        string memory storedHash = certificates[_regNo].certHash;
        return (keccak256(bytes(storedHash)) == keccak256(bytes(_certHash)));
    }
}
