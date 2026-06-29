import pandas as pd
from mlxtend.frequent_patterns import fpgrowth
from mlxtend.preprocessing import TransactionEncoder

class AffinityModel:
    """Mining co-pick associations for intelligent slotting."""
    def __init__(self, min_support: float = 0.01):
        self.min_support = min_support
        self.te = TransactionEncoder()

    def find_associations(self, order_history: list):
        # order_history: list of lists [sku1, sku2, ...]
        self.te.fit(order_history)
        data = self.te.transform(order_history)
        df = pd.DataFrame(data, columns=self.te.columns_)
        
        frequent_itemsets = fpgrowth(df, min_support=self.min_support, use_colnames=True)
        return frequent_itemsets
