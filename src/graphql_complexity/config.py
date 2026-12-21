import dataclasses


@dataclasses.dataclass
class Config:
    count_arg_name: str | None = "first"  # ToDo: Improve Unset
    count_missing_arg_value: int = 1
    # Upper bound for each argument-based multiplier. None preserves the
    # historical uncapped behavior.
    max_multiplier: int | None = None

    def __post_init__(self):
        if self.max_multiplier is not None and self.max_multiplier < 0:
            raise ValueError("max_multiplier must be greater than or equal to zero")
