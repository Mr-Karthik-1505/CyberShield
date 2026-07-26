import torch
import torch.nn as nn
from torch_geometric.nn import GATConv

class GAT(nn.Module):

    def __init__(self):
        super().__init__()

        self.gat1 = GATConv(
            in_channels=78,
            out_channels=64,
            heads=4,
            concat=True,
            dropout=0.2
        )

        self.gat2 = GATConv(
            in_channels=256,
            out_channels=15,
            heads=1,
            concat=False,
            dropout=0.2
        )
    def forward(self, x, edge_index):
        x = self.gat1(x, edge_index)
        x = torch.relu(x)
        x = nn.functional.dropout(
            x,
            p=0.2,
            training=self.training
        )
        x = self.gat2(x, edge_index)
        return x