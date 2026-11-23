# Capítulo 4: Perturbación Autoadjunta e Invariancia por Involución Anti-Unitaria

## 4.1 Involución Anti-Unitaria de Inversión
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, definimos la anti-involución de inversión $J_S: \mathcal{H}_0 \to \mathcal{H}_0$ dada por la composición $J_S = S \circ K$, donde $K$ denota la conjugación compleja $K\varphi(x) = \overline{\varphi(x)}$, y $S$ es el operador isométrico de inversión:
$$(S\varphi)(x) := \frac{1}{x} \varphi\left(\frac{1}{x}\right), \quad \varphi \in \mathcal{H}_0.$$
La aplicación $J_S$ es una anti-isometría unitaria que satisface $J_S^2 = I$ y $J_S^* = J_S$.

### Teorema 4.1 (Autoadjunticidad y Simetría $J_S$ del Operador Perturbado)
Sea $V \in L^\infty(J, \mathbb{R})$ un potencial real acotado que satisface la simetría de inversión $V(x^{-1}) = V(x)$ casi en todas partes sobre $J$. Definimos el operador perturbado $H: \mathcal{D}(D) \subset \mathcal{H}_0 \to \mathcal{H}_0$ como:
$$H := D + M_V,$$
donde $D = \overline{D_0}$ es la clausura del generador de dilataciones y $M_V$ es el operador de multiplicación por $V$. Entonces:
1. El operador $H$ es esencialmente autoadjunto sobre $C_c^\infty(J)$ y autoadjunto sobre $\mathcal{D}(H) = \mathcal{D}(D)$.
2. El operador $H$ conmuta exactamente con la anti-involución $J_S$, esto es, $J_S H J_S^* = H$.

#### Demostración
Puesto que $V \in L^\infty(J, \mathbb{R})$, el operador $M_V$ es acotado y autoadjunto en $\mathcal{H}_0$, con cota $\|M_V\| = \|V\|_{\infty}$. Por el Teorema de Kato-Rellich para perturbaciones acotadas de operadores autoadjuntos, la suma $H = D + M_V$ definida sobre $\mathcal{D}(H) = \mathcal{D}(D)$ es estrictamente autoadjunta y esencialmente autoadjunta sobre cualquier núcleo denso de $D$, tal como $C_c^\infty(J)$.

Para demostrar la simetría $J_S H J_S^* = H$, evaluamos en primer lugar la acción del conmutador sobre el operador libre $D$ para un elemento arbitrario $\varphi \in C_c^\infty(J)$. La anti-involución $J_S$ actúa según:
$$(J_S \varphi)(x) = \frac{1}{x} \overline{\varphi\left(\frac{1}{x}\right)}.$$
Diferenciando con respecto a $x$ mediante la regla de la cadena:
$$(J_S \varphi)'(x) = -\frac{1}{x^2} \overline{\varphi\left(\frac{1}{x}\right)} - \frac{1}{x^3} \overline{\varphi'\left(\frac{1}{x}\right)}.$$
Aplicando el operador $D$ al elemento $J_S \varphi$:
$$D(J_S \varphi)(x) = i \left( x (J_S \varphi)'(x) + \frac{1}{2} (J_S \varphi)(x) \right) = i \left( -\frac{1}{x^2} \overline{\varphi'\left(\frac{1}{x}\right)} - \frac{1}{2x} \overline{\varphi\left(\frac{1}{x}\right)} \right).$$
Por otro lado, calculando $J_S(D \varphi)(x)$ directamente desde la definición:
$$D\varphi(y) = i y \varphi'(y) + \frac{i}{2}\varphi(y) \implies (KD\varphi)(y) = -i y \overline{\varphi'(y)} - \frac{i}{2}\overline{\varphi(y)}.$$
Sustituyendo $y = 1/x$ y multiplicando por $x^{-1}$:
$$J_S(D\varphi)(x) = \frac{1}{x} (KD\varphi)\left(\frac{1}{x}\right) = \frac{1}{x} \left( -\frac{i}{x} \overline{\varphi'\left(\frac{1}{x}\right)} - \frac{i}{2}\overline{\varphi\left(\frac{1}{x}\right)} \right) = D(J_S \varphi)(x).$$
De este modo, $J_S D J_S^* = D$. Finalmente, para el potencial $M_V$, la simetría $V(x^{-1}) = V(x)$ implica:
$$(J_S M_V \varphi)(x) = \frac{1}{x} \overline{V\left(\frac{1}{x}\right) \varphi\left(\frac{1}{x}\right)} = V(x) \frac{1}{x} \overline{\varphi\left(\frac{1}{x}\right)} = (M_V J_S \varphi)(x).$$
Combinando ambos términos, se obtiene la identidad $J_S H J_S^* = H$ sobre $\mathcal{D}(H)$. ◼