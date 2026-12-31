import dataclasses
from collections.abc import Sequence


@dataclasses.dataclass
class Config:
    # Argument(s) giving the size of a list field. With several names, the largest
    # size found wins. None disables list multipliers.
    count_arg_name: str | Sequence[str] | None = "first"  # ToDo: Improve Unset
    count_missing_arg_value: int = 1
    # Upper bound for each argument-based multiplier. None preserves the
    # historical uncapped behavior.
    max_multiplier: int | None = None
    # Apply a field's size argument to the ``edges``/``nodes`` of the Relay-style
    # connection it returns. Off by default because it raises costs.
    connections: bool = False

    def __post_init__(self):
        if self.max_multiplier is not None and self.max_multiplier < 0:
            raise ValueError("max_multiplier must be greater than or equal to zero")
