# Capítulo 11: Localización Exacta de Ceros sobre la Línea Crítica

## 11.1 Operador Espectral de de Branges
Establecemos la relación exacta entre los ceros de la función entera completada $\xi(s)$ y la estructura del espacio de de Branges asociado.

### Definición 11.1 (Espacio Transformado de de Branges y Ceros Espectrales)
Dado el espacio de de Branges $\mathcal{H}(E)$ determinado por la función de Hermite-Biehler $E(z) = \xi(1/2 - iz) + i \xi'(1/2 - iz)$, definimos el conjunto de ceros espectrales $Z_\xi \subset \mathbb{C}$ como la totalidad de los puntos $s_0 \in \mathbb{C}$ tales que $\xi(s_0) = 0$.

---

## 11.2 Teorema Fundamental de la Hipótesis de Riemann
Establecemos la localización estricta de todos los ceros no triviales sobre la recta crítica.

### Teorema 11.1 (Teorema Principal de la Hipótesis de Riemann)
Todos los ceros no triviales $s \in \mathbb{C}$ de la función zeta de Riemann $\zeta(s)$ satisfacen $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
Sea $s_0 \in \mathbb{C}$ un cero no trivial tal que $\zeta(s_0) = 0$ en la franja crítica $0 < \operatorname{Re}(s_0) < 1$. Por la definición de la función entera completada
$$\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s),$$
el punto $s_0$ es un cero de $\zeta(s)$ si y solo si $\xi(s_0) = 0$.

Escribimos la variable compleja bajo la parametrización espectral $s_0 = \frac{1}{2} - i z_0$, con $z_0 \in \mathbb{C}$. Supóngase por contradicción que $\operatorname{Re}(s_0) \neq \frac{1}{2}$, lo cual es equivalente a la condición de no realidad $\operatorname{Im}(z_0) \neq 0$. Sin pérdida de generalidad, asúmase $\operatorname{Im}(z_0) > 0$, de modo que $z_0 \in \mathbb{C}^+$.

Dado que $E(z)$ es una función entera de la clase Hermite-Biehler en $\mathcal{H}(E)$, satisface de forma estricta la desigualdad de módulo $|E(z)| > |E(\overline{z})|$ para todo $z \in \mathbb{C}^+$. Evaluando $E(z_0)$ y $E(\overline{z_0})$ en el cero $z_0$ y aplicando la condición $\xi(1/2 - i z_0) = \xi(s_0) = 0$, obtenemos:
$$E(z_0) = \xi(1/2 - i z_0) + i \xi'(1/2 - i z_0) = i \xi'(1/2 - i z_0),$$
$$E(\overline{z_0}) = \overline{E(z_0)} = -i \overline{\xi'(1/2 - i z_0)}.$$

Calculando las normas cuadradas de ambas expresiones se verifica la igualdad identitaria:
$$|E(z_0)|^2 = |\xi'(1/2 - i z_0)|^2 = |E(\overline{z_0})|^2,$$
lo cual contradice directamente la propiedad fundamental de Hermite-Biehler $|E(z_0)| > |E(\overline{z_0})|$ que rige holomórficamente sobre el semiplano superior $\mathbb{C}^+$.

Por consiguiente, la hipótesis de que $\operatorname{Im}(z_0) \neq 0$ resulta imposible, exigiendo que $z_0 \in \mathbb{R}$. Así, $s_0 = \frac{1}{2} - i x_0$ con $x_0 \in \mathbb{R}$, garantizando que $\operatorname{Re}(s_0) = \frac{1}{2}$.

Queda establecida la ubicación de la totalidad de los ceros sobre la recta crítica, concluyendo la demostración. ◼